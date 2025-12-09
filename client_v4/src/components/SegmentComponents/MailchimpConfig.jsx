import React, { useEffect, useState } from "react";
import { Select, Table, Button, message } from "antd";
import { ArrowRightOutlined } from "@ant-design/icons";
import { useRecoilValue } from "recoil";
import { newSegmentNameAtom } from "../../store";
import mailchimpImg from "../../assets/images/mailchimp.png";
import { getMailChimpAudience } from "../../services/integrationServices";
import { authUserAtom } from "../../store/atoms/AuthUserAtoms";
import { getSegmentFields, pushSegmentToMailchimp } from "../../services/audience";
import { useNavigate } from "react-router-dom";

const MailchimpConfig = () => {
  const segmentName = useRecoilValue(newSegmentNameAtom);
  const segmentTableName = useRecoilValue(newSegmentNameAtom);
  const [selectedAudience, setSelectedAudience] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [mailchimpAudiences, setMailchimpAudiences] = useState([]);
  const [segmentFields, setSegmentFields] = useState([]);
  const user = useRecoilValue(authUserAtom);
  const [isAudienceLoading, setIsAudienceLoading] = useState(false);
  const navigate = useNavigate()

  // Mock audiences - In real implementation, fetch from Mailchimp API
  const audiences = [
    { label: "Main Newsletter List", value: "list_1" },
    { label: "Product Updates", value: "list_2" },
  ];

  const mailchimpFields = [
    { key: "4", field: "email", example: "john.doe@example.com", required: true, semantics: ["email", "mail", "e-mail", "email_address"] },
    { key: "1", field: "account_name", example: "Acme Corp", semantics: ["account_name", "company", "organization", "business_name"] },
    { key: "2", field: "first_name", example: "John", semantics: ["first_name", "firstname", "fname", "given_name"] },
    { key: "3", field: "last_name", example: "Doe", semantics: ["last_name", "lastname", "lname", "surname"] },
  ];

  const [fieldMappings, setFieldMappings] = useState({});

  // Function to find semantic matches
  const findSemanticMatch = (mailchimpField, segmentFields) => {
    const field = mailchimpFields.find(f => f.field === mailchimpField);
    if (!field?.semantics) return null;
    
    return segmentFields.find(segmentField => 
      field.semantics.some(semantic => 
        segmentField.value.toLowerCase().includes(semantic.toLowerCase())
      )
    )?.value || "";
  };

  // Auto-populate mappings when segment fields are loaded
  useEffect(() => {
    if (segmentFields.length > 0) {
      const initialMappings = {};
      mailchimpFields.forEach(field => {
        const semanticMatch = findSemanticMatch(field.field, segmentFields);
        initialMappings[field.field] = semanticMatch;
      });
      setFieldMappings(initialMappings);
    }
  }, [segmentFields]);

  const columns = [
    {
      title: (
        <div className="flex items-center gap-1.5">
          <img src={mailchimpImg} alt="mailchimp" width={20} />
          <p className="body_Regular !font-bold">Mailchimp Fields</p>
        </div>
      ),
      dataIndex: "field",
      key: "field",
      render: (field, record) => (
        <div className="flex items-center gap-1.5">
          <p>{field}{record.required && <span className="text-red-500 ml-1">*</span>}</p>
          <ArrowRightOutlined className="text-secondary ml-6" />
        </div>
      ),
    },
    {
      title: (
        <div className="flex items-center gap-1.5">
          <p className="body_Regular !font-bold">{segmentName} Fields</p>
        </div>
      ),
      key: "mapping",
      render: (_, record) => (
        <Select
          className="w-full"
          placeholder="Select field to map"
          value={fieldMappings[record.field]}
          onChange={(value) => handleFieldMapping(record.field, value)}
          options={[{ label: 'None', value: '' }, ...segmentFields]}
        />
      ),
    },
    {
      title: "Example",
      dataIndex: "example",
      key: "example",
    },
  ];

  const handleFieldMapping = (mailchimpField, segmentField) => {
    setFieldMappings((prev) => ({
      ...prev,
      [mailchimpField]: segmentField,
    }));
  };

  const handlePush = async () => {
    if (!selectedAudience) {
      message.error("Please select an audience");
      return;
    }

    if (!segmentTableName) {
      message.error("Something went wrong while saving the Segment");
      return;
    }

    const requiredFields = ["email"]; // email is mandatory for Mailchimp
    const missingFields = requiredFields.filter(
      (field) => !fieldMappings[field]
    );

    if (missingFields.length > 0) {
      message.error(`Please map required fields: ${missingFields.join(", ")}`);
      return;
    }

    try {
      setIsLoading(true);
      const loadingMsg = message.loading("Pushing to Mailchimp...", 0);

      // Remove fields with "None" selected (empty string value)
      const cleanedMappings = Object.entries(fieldMappings).reduce((acc, [key, value]) => {
        if (value !== '') {
          acc[key] = value;
        }
        return acc;
      }, {});

      // Make API call with cleaned mappings
      const response = await pushSegmentToMailchimp({
        user_id: "9cbd8c48-986e-4df1-b312-cd693d0e0d7a", 
        audience_id: selectedAudience, 
        field_mappings: cleanedMappings, 
        segment_table_name: segmentTableName.replaceAll('-', '_')
      });

      loadingMsg();

      if (!response.data?.success) {
        throw new Error(response.data?.message || 'Failed to push to Mailchimp');
      }

      message.success({
        content: "Successfully pushed to Mailchimp",
        duration: 3
      });

    } catch (error) {
      console.error("Error pushing to Mailchimp:", error);
      
      // Handle specific error cases
      let errorMessage = "Failed to push to Mailchimp";
      
      if (error.response) {
        // Server responded with error
        const serverError = error.response.data;
        if (serverError.error?.includes('segments_temp')) {
          errorMessage = "Error creating temporary segment table";
        } else if (serverError.error?.includes('lambda-url')) {
          errorMessage = "Error connecting to Mailchimp service";
        } else if (serverError.error) {
          errorMessage = serverError.error;
        }
      } else if (error.request) {
        // Request made but no response
        errorMessage = "No response from server. Please check your connection.";
      }
      
      message.error({
        content: errorMessage,
        duration: 5,
        key: 'mailchimp-error'
      });
    } finally {
      setIsLoading(false);
      navigate('/audiences');
    }
  };

  useEffect(() => {
    const fetchMailchimpAudiences = async () => {
      try {
        setIsAudienceLoading(true);
        const response = await getMailChimpAudience({user_id: "9cbd8c48-986e-4df1-b312-cd693d0e0d7a"});
        if (!response?.data?.result) {
          throw new Error('Failed to fetch Mailchimp audiences');
        }
        setMailchimpAudiences(response.data.result.map((audience) => ({
          label: audience.audience_name, 
          value: audience.audience_id
        })));
      } catch (error) {
        console.error('Error fetching Mailchimp audiences:', error);
        message.error({
          content: 'Failed to load Mailchimp audiences. Please try again.',
          duration: 5
        });
      } finally {
        setIsAudienceLoading(false);
      }
    }

    const segmentFields = async () => {
      try {
        const response = await getSegmentFields({
          segment_table_name: "segment_data_"+segmentTableName.replaceAll('-', '_')
        });
        
        if (response.status !== 200 || !response?.data) {
          throw new Error('Failed to fetch segment fields');
        }

        setSegmentFields(response.data.map((field) => ({
          label: field.field_name, 
          value: field.field_name
        })));
      } catch (error) {
        console.error('Error fetching segment fields:', error);
        message.error({
          content: 'Failed to load segment fields. Please try again.',
          duration: 5
        });
        // Navigate back if we can't load essential data
        navigate('/audiences');
      }
    }
    fetchMailchimpAudiences();
    segmentFields();
  }, [])

  return (
    <div className="h-screen overflow-y-scroll">
      <div className="h4_Medium text-primary px-32 py-4 flex items-center gap-3">
        <img src={mailchimpImg} alt="mailchimp" width={24} />
        <p>Configure Sync to Mailchimp</p>
      </div>

      <div className="px-36 flex flex-col justify-center gap-10">
        <div className="flex flex-col gap-4 border-b border-character pb-10">
          <p className="h5_Regular">Select Mailchimp Audience</p>
          <p className="body_Regular text-secondary">
            {isAudienceLoading ? "Loading audiences..." : "Choose the audience where you want to push your segment data"}
          </p>
          <Select
            className="w-1/2"
            placeholder="Select an audience"
            options={mailchimpAudiences}
            value={selectedAudience}
            onChange={setSelectedAudience}
            disabled={isAudienceLoading}
          />
        </div>

        <div className="flex flex-col gap-4 border-b border-character pb-10">
          <p className="h5_Regular">Map Fields</p>
          <p className="body_Regular text-secondary">
            Map your segment fields to Mailchimp fields. Email field is required.
          </p>
          <Table
            dataSource={mailchimpFields}
            columns={columns}
            pagination={false}
          />
        </div>
      </div>

      <div className="flex justify-end items-center gap-4 px-36 py-6">
        <Button
          type="primary"
          className="bg-primary text-white"
          onClick={handlePush}
          loading={isLoading}
        >
          Push to Mailchimp
        </Button>
      </div>
    </div>
  );
};

export default MailchimpConfig;
