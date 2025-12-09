import React, { useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import { Layout, Button, Row, Col, Typography, Space, Divider, Card, Form } from "antd";
import loginPageImage from "../../../assets/images/loginpageImage.png";
import gtmcopilotLogo from "../../../assets/images/gtmCopilotname.svg";
import "./VerifyPassword.css";
import Toaster from "../../../components/Toaster/Toaster";
import ShowModal from "../../../components/Modal/Modal";
import { VerfiyUser } from "../../../services/AuthServices";
import { Link } from "react-router-dom";


const VerifyPassword = () => {
  const location = useLocation();
  const { verifyCode, verifyId } = useParams();
  const queryParams = new URLSearchParams(location.search);
  const nextUrl = queryParams.get("to");
  const code = verifyCode;
  const id = verifyId;

  const { Title } = Typography;
  const { Header, Footer, Content } = Layout;

  const [ShowToaster, setShowToaster] = useState(false);
  const [ShowToasterContent, setShowToasterContent] = useState({});

  const [Modal, setModal] = useState(false);
  const [ModalContent, setModalContent] = useState({});

  const verifyusers = async (e) => {
    e.preventDefault();
    const data = {
      verification_code: code,
      user_id: id,
      app: import.meta.env.VITE_LOGIN_PAGE
    }

    let response = await VerfiyUser(data);

    if (response.data.status === 'success') {
      setModalContent({
        content: 'Your account has been verified successfully. Please login to continue.',
        title: 'Account Verified Successfully',
        closeAction: "/login",
        okAction: "/login",
        btnText: 'Return to Login page'
      })
      setModal(true)
    }

    if (response.data.status === 'error') {
      setShowToaster(true);
      setShowToasterContent({
        type: response.data.status,
        content: response.data.message
      })
    }
  }

  return (
    <>
      {Modal ?
        <>
          <ShowModal props={ModalContent} />
        </> :
        <>
          {ShowToaster && <Toaster props={ShowToasterContent} />}
          <Layout className="h-[100dvh] ">
            <Layout.Header className="xl:px-12 lg:px-0 xl:gap-y-6 lg:gap-y-6 md:gap-y-6 sm:gap-y-6 shadow bg-white">
              <Row>
                <Col span={12} className="self-center">
                  <img src={gtmcopilotLogo} alt="iCustomer" />
                </Col>
                <Col span={12}>
                  <div className={'flex justify-end'}>
                    <p>
                       {/* <span>Already a member?</span> */}
                      <Link to="/login" className={'ml-2.5 text-[#2966BC]'}>
                        {/* Login */}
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
                  <Col span={4} />
                  <Col span={16} className="gutter-row mb-8">
                    <Title level={1}>Please Verify your Account</Title>
                    <Form.Item layout="vertical" className="pt-6 mb-5">
                      <Button type="primary" onClick={(e) => { verifyusers(e) }} className={'w-full mt-4'} style={{borderRadius: "60px", width: "80%"}}>Verify</Button>
                    </Form.Item>

                  </Col>

                  <Col span={4} />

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

export default VerifyPassword;