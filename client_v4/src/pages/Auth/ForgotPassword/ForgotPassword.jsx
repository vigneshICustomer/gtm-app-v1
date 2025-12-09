import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Layout, Button, Row, Col, Typography, Form, Input, Space, Divider, Card } from "antd";
import loginPageImage from "../../../assets/images/loginpageImage.png";
import gtmcopilotLogo from "../../../assets/images/gtmcopilot_logo_s.png";
import newgtmcopilotLogo from '../../../assets/images/gtmCopilotname.svg';

import { MailOutlined } from "@ant-design/icons";
import "./ForgotPassword.css";
import { Forgotpassword } from "../../../services/AuthServices";
import Toaster from "../../../components/Toaster/Toaster";
import ShowModal from "../../../components/Modal/Modal";

const ForgotPassword = () => {

  const { Title, Text } = Typography;
  const { Header, Footer, Content } = Layout;

  const [ShowToaster, setShowToaster] = useState(false);
  const [ShowToasterContent, setShowToasterContent] = useState({});

  const [Modal, setModal] = useState(false);
  const [ModalContent, setModalContent] = useState({});
	const [loading, setLoading] = useState(false)


  const validate = (values) =>{
    let emailRegex = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    let isValid = true;

    if(values.email && !emailRegex.test(values.email)){
      isValid = false;
      setShowToaster(true);
      setShowToasterContent({
        type: 'error',
        content: 'Please enter a valid email address'
      })
    }
    return isValid;
  }

  const onFinish= async (values) => {
    let isValid = validate(values);
    if(isValid){
			setLoading(true)
      const data = {
        email : values.email
      }
      let response = await Forgotpassword(data);
      if(response.data.status === "success"){
        setModalContent({
          content: 'Please check your mail to verify your account.',
          title: 'Verification Code Sent',
          closeAction: '/login',
          okAction: '/login',
          btnText: 'Return to Login page'
        })
        setModal(true);
      }
      if(response.data.status === "error"){
        setShowToaster(true);
        setShowToasterContent({
          type: response.data.status,
          content: response.data.message
        })
      }
			setLoading(false)
    }
  }

  return (
    <>
      {Modal ?
        <>
          <ShowModal props={ModalContent} />
        </> :
        <>
          {ShowToaster && <Toaster props={ShowToasterContent}  />}
          <Layout className="h-[100dvh] ">
            <Layout.Header className="xl:px-12 lg:px-0 xl:gap-y-6 lg:gap-y-6 md:gap-y-6 sm:gap-y-6 shadow bg-white">
              <Row>
                <Col span={12} className="self-center">
                  <img src={newgtmcopilotLogo} alt="iCustomer" />
                </Col>
                <Col span={12}>
                  <div className={'flex justify-end'}>
                    <p>
                       <span>Already a member?</span>
                      <Link to="/login" className={'ml-2.5 text-[#2966BC]'}>
                        Login
                      </Link>
                    </p>
                  </div>
                </Col>
              </Row>
            </Layout.Header>
            <Content
              className={
                'xl:px-12 lg:px-0 py-0 xl:gap-y-6 lg:gap-y-6 md:gap-y-6 sm:gap-y-6 flex justify-center items-center mt-16'
              }
            >
              <Card
                className="w-[52rem] p-8 card text-center translate-y-[-10%]"
                styles={{ body: { padding: 0 } }}
              >
                <Row className="flex justify-between">
                  <Col span={5} className="text-balance text-left">
                    {/* <Title level={1}>Forgot Password</Title> */}
                  </Col>
                <Col span={14} className="gutter-row mb-8">
                  <Title level={1}>Forgot Password</Title>

                  <Form onFinish={onFinish}>
                    <Form.Item
                      label="Email"
                      name="email"
                      layout="vertical"
                      required
                      rules={[
                        {
                          required: true,
                          message: 'Please enter your email',
                        },
                        {
                          type: 'email',
                          message: 'Please enter a valid email',
                        },
                      ]}
                    >
                      <Input placeholder="Enter your email" type={"email"} />
                    </Form.Item>
                    <Form.Item layout="vertical" className="pt-6 mb-5">
                      <Button type="primary" htmlType={"submit"} className={'w-4/5 mt-4 disabled:cursor-not-allowed'} disabled={loading}  >Verify</Button>
                    </Form.Item>
                  </Form>
                </Col>
                 <Col span={5} className="text-balance text-left">
                    {/* <Title level={1}>Forgot Password</Title> */}
                  </Col>
                </Row>
              </Card>
            </Content>
            <Footer className="z-[1] flex justify-center">@ All Rights Reserved to iCustomer</Footer>
          </Layout>
        </>
      }
    </>
  );
}

export default ForgotPassword;