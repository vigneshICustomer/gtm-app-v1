import { Avatar, Button, Card, Form, Input, Spin } from "antd";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRecoilState } from "recoil";
import { selectedWorkspaceAtom } from "../../store/atoms/WorkspaceAtoms";

const OrganisationDetailForm = ({ handleSuccess }) => {
  const [loading, setLoading] = useState(true);
  const onFinish = (values) => {
    console.log("Success:", values);
    handleSuccess();
  };

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <div className="w-full h-full flex justify-center items-center">
        <Spin />
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      <Form layout={null} size="large" style={{ maxWidth: "600px" }}>
        <Form.Item>
          <Input placeholder="Enter organisation name" />
        </Form.Item>
        <Form.Item>
          <Input placeholder="Enter organisation address" />
        </Form.Item>
        <Form.Item>
          <Button style={{ width: "100px" }} onClick={onFinish} type="primary">
            Next
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

const PlanListing = ({ handleSuccess }) => {
  const [loading, setLoading] = useState(true);
  const [selectPlanId, setSelectedPlanId] = useState(null);

  const handleSubscription = () => {
    handleSuccess();
  };

  const handleChangePlan = (planId) => {
    setSelectedPlanId(planId);
  };

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 3000);
  }, []);

  return (
    <div className="w-full h-full p-8 flex flex-col gap-4">
      <div className="flex gap-4">
        {["PlanA", "PlanB", "PlanC"].map((ele, index) => (
          <Card
            loading={loading}
            style={{
              minWidth: 300,
            }}
            className={`${
              index === selectPlanId ? "border-blue-200 border-2" : ""
            }`}
            onClick={() => setSelectedPlanId(index)}
          >
            <Card.Meta
              avatar={
                <Avatar src="https://api.dicebear.com/7.x/miniavs/svg?seed=1" />
              }
              title={ele}
              description={
                <>
                  <p>All Features</p>
                  <p>Dedicated account manager</p>
                  <p>Custom solutions</p>
                </>
              }
            />
          </Card>
        ))}
      </div>
      <Button
        style={{ width: "100px" }}
        type="primary"
        onClick={handleSubscription}
        disabled={!selectPlanId}
      >
        Next
      </Button>
    </div>
  );
};

const WorkspaceListing = ({ handleSuccess }) => {
  const [loading, setLoading] = useState(true);
  const [_, setSelectedWorkspace] = useRecoilState(selectedWorkspaceAtom);

  const handleChangeWorkspace = (value) => {
    setSelectedWorkspace(value);
    handleSuccess(value);
  };

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 3000);
  }, []);

  if (loading) {
    return (
      <div className="w-full h-full flex justify-center items-center">
        <Spin />
      </div>
    );
  }

  return (
    <div className="w-full h-full p-8 flex flex-col gap-6">
      <div className="flex justify-between">
        <div className="font-bold text-xl">Select a Workspace</div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="font-bold text-lg text-gray-600">Organisation</div>
        <div className="font-semibold text-base">Test</div>
      </div>

      <div className="flex flex-col gap-4">
        {["Workspace1", "Workspce2", "Workspace3"].map((ele, index) => (
          <div
            className={`w-full p-2 flex justify-between border-2 cursor-pointer rounded-md hover:border-blue-400`}
            onClick={() => handleChangeWorkspace(ele)}
          >
            <div className="flex gap-4 items-center">
              <div className="text-normal">{ele}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Onboarding = () => {
  const [loading, setLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState("form");
  const navigate = useNavigate();

  const handleOrganisationFormSuccess = () => {
    setCurrentStep("plan");
  };

  const onSubscriptionSuccess = () => {
    setCurrentStep("workspace");
  };

  const gotoWorkspace = (workspaceId) => {
    setLoading(true);
    setTimeout(() => {
      navigate("/settings");
    }, 1000);
  };

  useEffect(() => {
    // Mocking get detalils API

    setTimeout(() => {
      setLoading(false);
    }, 3000);
  }, []);

  if (loading) {
    return (
      <div className="w-full h-full flex justify-center items-center">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div
      className="w-screen h-screen
     flex justify-center items-center"
    >
      <div className="w-3/4">
        <Card title="Welcome to GTM Co Pilot">
          {currentStep === "form" ? (
            <OrganisationDetailForm
              handleSuccess={handleOrganisationFormSuccess}
            />
          ) : null}
          {currentStep === "plan" ? (
            <PlanListing handleSuccess={onSubscriptionSuccess} />
          ) : null}
          {currentStep === "workspace" ? (
            <WorkspaceListing handleSuccess={gotoWorkspace} />
          ) : null}
        </Card>
      </div>
    </div>
  );
};

export default Onboarding;
