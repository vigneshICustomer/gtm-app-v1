import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Layout, Button, Row, Col, Typography, Form, Input, Space, Divider, Checkbox, message, Card, Flex } from "antd";
import loginPageImage from "../../../assets/images/loginpageImage.png";
import gtmcopilotLogo from "../../../assets/images/gtmCopilotname.svg";
import { MailOutlined, LockOutlined } from "@ant-design/icons";
import crypto from "crypto-js";
import "./SignUp.css";
import { RegisterUser, getInviteData } from "../../../services/AuthServices";
import Toaster from "../../../components/Toaster/Toaster";
import GoogleAuth from "../../../components/GoogleAuth/GoogleAuth";
import ShowModal from "../../../components/Modal/Modal";
import SignUpManual from "./SignUpManual";

const SignUp = ({ setIsLoggedIn, onLogin, redirectPath }) => {
  const commonMail = [ 'hotmail.com', 'outlook.com', 'yahoo.com', 'icloud.com', 'protonmail.com'];
  const userDetails = "abcd"
  const isLoggedIn = userDetails?.id ? true : false;
  const navigate = useNavigate();
  const location = useLocation(); // To get query params
  const searchParams = new URLSearchParams(location.search);
  const invitationCode = searchParams.get('invitation');

  if (isLoggedIn) {
    // history.push('/explore-audience');
  }

  const { Title, Text } = Typography;
  const { Header, Footer, Content } = Layout;

  const [ShowToaster, setShowToaster] = useState(false);
  const [ShowToasterContent, setShowToasterContent] = useState({});

  const [Modal, setModal] = useState(false);
  const [ModalContent, setModalContent] = useState({});
  const [invitationDetails, setInvitationDetails] = useState(null);
	const [manual, setManual] = useState(false);

  useEffect(() => {
    if (!invitationCode) {
      navigate("/login");
    } else {
      fetchInvitationDetails(invitationCode);
    }
  }, [invitationCode, navigate]);

  const fetchInvitationDetails = async (code) => {
    try {
      const response = await getInviteData({ invitation_id: code });
      if (response?.data?.status === 'success') {
        if(response?.data?.result.length > 0){
          setInvitationDetails(response.data.result[0]);
        }
        else{
          message.error("Invalid invitation")
        }
      } else {
        message.error("Invalid invitation. Please contact your Admin")
        navigate("/login");
      }
    } catch (error) {
      navigate("/login");
    }
  };

  return (
    <>
      {Modal ?
        <>
          <ShowModal props={ModalContent} />
        </> : 
        <>
          {ShowToaster && <Toaster props={ShowToasterContent} />}
          <Layout className="h-[100dvh] ">
            <Layout.Header className="xl:px-12 lg:px-0 xl:gap-y-6 lg:gap-y-6 md:gap-y-6 sm:gap-y-6 shadow bg-white z-[100]">
              <Row>
                <Col span={12} className="self-center">
                  <img src={gtmcopilotLogo} alt="iCustomer" />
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
                'xl:px-12 lg:px-0 py-0 xl:gap-y-6 lg:gap-y-6 md:gap-y-6 sm:gap-y-6 flex justify-center items-center mt-16 z-10'
              }
            >
              {
                manual 
                ? <SignUpManual setManual={setManual} redirectPath={redirectPath} invitationDetails={invitationDetails}/>  
                : <Card
                    className="w-[52rem] p-8 card text-center translate-y-[-10%]"
                    styles={{ body: { padding: 0 } }}
                  >
                    <h1 className="mb-0 text-4xl font-semibold">
                      Create your account
                    </h1>
                    <h2 className="text-2xl font-medium">
                      Sign up with your work email to get started?
                    </h2>
                    <Flex
                      vertical
                      wrap
                      gap="1rem"
                      justify="center"
                      align="center"
                      className="mt-6 "
                    >
                      <GoogleAuth 
                        setIsLoggedIn={setIsLoggedIn} 
                        onLogin={onLogin} 
                        invitationDetails={invitationDetails} 
                      />
                      <Button
                        icon={<MailOutlined size={14} className="text-sm" />}
                        key="manual-signup-button"
                        className="w-64 gap-3 text-base"
                        onClick={() => {
                          setManual(true)
                        }}
                      >
                        Create account manually
                      </Button>
                    </Flex>
                  </Card>
              }
              
            </Content>
            <Footer className="z-[1] flex justify-center">@ All Rights Reserved to iCustomer</Footer>

          </Layout>
        </>
      }
    </>
  );
}

export default SignUp;