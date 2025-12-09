import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Layout, Button, Row, Col, Typography, Form, Input, Space, Divider, Checkbox, message, Card, Flex } from "antd";
import loginPageImage from "../../../assets/images/loginpageImage.png";
import gtmcopilotLogo from "../../../assets/images/gtmCopilotname.svg";
import { MailOutlined, LockOutlined } from "@ant-design/icons";
import crypto from "crypto-js";
import { RegisterUser, getInviteData } from "../../../services/AuthServices";
import Toaster from "../../../components/Toaster/Toaster";
import GoogleAuth from "../../../components/GoogleAuth/GoogleAuth";
import ShowModal from "../../../components/Modal/Modal";
import "./SignUp.css"

const SignUpManual = ({ setIsLoggedIn, onLogin, redirectPath, setManual, invitationDetails }) => {
  const commonMail = ['gmail.com', 'hotmail.com', 'outlook.com', 'yahoo.com', 'icloud.com', 'protonmail.com'];
  const userDetails = "abcd"
  const isLoggedIn = userDetails?.id ? true : false;
  const navigate = useNavigate();
  const location = useLocation(); // To get query params
  const searchParams = new URLSearchParams(location.search);
  const invitationCode = searchParams.get('invitation');
	const [form] = Form.useForm();
	const [blurCount, setBlurCount] = useState(0)

  const { Title, Text } = Typography;
  const { Header, Footer, Content } = Layout;

  const [CheckBox, setCheckBox] = useState(false);

  const [ShowToaster, setShowToaster] = useState(false);
  const [ShowToasterContent, setShowToasterContent] = useState({});

  const [Modal, setModal] = useState(false);
  const [ModalContent, setModalContent] = useState({});
	const [loading, setLoading] = useState(false)  

  const handleCheckBox = (e) => {
    setCheckBox(e.target.checked)
  }

  const validate = (values) => {
    let emailRegex = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    let isValid = true;

    if (values.email && !emailRegex.test(values.email)) {
      isValid = false;
      setShowToaster(true);
      setShowToasterContent({
        type: 'error',
        content: 'Please enter a valid email address'
      })
    }

    if (values.email && commonMail.includes(values.email.split('@')[1])) {
      isValid = false;
      setShowToaster(true);
      setShowToasterContent({
        type: 'error',
        content: 'User with Business Email are allowed to register'
      })
    }

    if (values.password && values.password.length < 8) {
      isValid = false;
      setShowToaster(true);
      setShowToasterContent({
        type: 'error',
        content: 'Password must be more than 8 characters'
      })
    }

    if (values.confirmPassword && values.confirmPassword.length < 8) {
      isValid = false;
      setShowToaster(true);
      setShowToasterContent({
        type: 'error',
        content: 'Confirm password must be more than 8 characters'
      })
    }

    // if (values.password !== values.confirmPassword) {
    //   isValid = false;
    //   setShowToaster(true);
    //   setShowToasterContent({
    //     type: 'error',
    //     content: 'Password & confirm password must be same'
    //   })
    // }

    // if (!CheckBox) {
    //   isValid = false;
    //   setShowToaster(true);
    //   setShowToasterContent({
    //     type: 'error',
    //     content: 'Please accept to receive emails'
    //   })
    // }

    return isValid;
  }
  const [validation, setValidation] = useState({
    hasMinChars: false,
    hasNumber: false,
    hasSpecialChar: false,
    hasUpperAndLower: false,
	});
  console.log('validation', validation)

	const validatePassword = (password) => {
		setValidation({
		hasMinChars: password.length >= 8,
		hasNumber: /(?=.*\d)/.test(password),
		hasSpecialChar: /(?=.*[\W_])/.test(password),
		hasUpperAndLower: /(?=.*[a-z])(?=.*[A-Z])/.test(password),
		});
	};

	const handlePasswordChange = () => {
		const password = form.getFieldValue('password'); 
		validatePassword(password);
	};

	const handleBlurCount = () =>{
		setBlurCount(prev => prev+1)
	}

  const onFinish = async (values) => {
    let isValid = validate(values);
    if (isValid) {
			setLoading(true)
      message.loading("Please wait, registering your account!")
      let Register = await RegisterUser({
        email: values.email,
        // password: crypto.MD5(values.password).toString(),
        password: values.password,
        username: values.email,
        organization_name: values.email.split('@')[1].replace('.', ' '),
        organization_domain: values.email.split('@')[1],
        name: values.email.split('@')[0],
        redirectPath: redirectPath,
        app: import.meta.env.VITE_VERIFY_PAGE,
        role: invitationDetails?.role
      });

      if (Register.data) {
        setShowToaster(true);
        setShowToasterContent({
          type: Register.data.status,
          content: Register.data.message
        })
      }

      if (Register.data.status === 'success') {
        setModal(true);
        setModalContent({
          content: 'Your registration was successfull, please check your mail to verify your account.',
          title: 'Registered Successfully',
          closeAction: '/login',
          okAction: '/login',
          btnText: 'Return to Login page'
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
          {ShowToaster && <Toaster props={ShowToasterContent} />}

          <Card
            className="w-[52rem] p-8 card text-center
            translate-y-[-10%]"
            styles={{ body: { padding: 0 } }}
          >
            <Row className="flex justify-between">
              <Col span={10} className="text-balance text-left">
                <Title level={1}>Sign up for iCustomer</Title>
                <h2 className="text-2xl font-medium">
                  We recommend using a work email.
                </h2>
              </Col>
              <Col span={14} className="gutter-row">
                <Form onFinish={onFinish} form={form}>
                  <Form.Item
                    label="Email"
                    name="email"
                    layout="vertical"
                    required
                    // className="pb-10"
                    rules={[
                      {
                        required: true,
                        message: 'Please enter your email',
                      },
                      {
                        type: 'email',
                        message: 'Please enter a valid email',
                      },
                      ({ getFieldValue }) => ({
                        validator(_, value) {
                          if (!value || value === invitationDetails.email) {
                            return Promise.resolve();
                          }
                          return Promise.reject(new Error("Please use the same invited email"));
                        },
                      }),
                    ]}
                  >
                    <Input placeholder="info@yourmail.com" type={'email'} />
                  </Form.Item>

                  <Form.Item
                    label="Password"
                    name="password"
                    validateTrigger={blurCount > 1 ? "onBlur": "onChange" }
                    rules={[
													{
														required: true,
														message: 'Please enter password',
													},
													{
														pattern: /(?=.*[a-z])/,
														message: 'Password must contain at least one lowercase letter',
													},
													{
														pattern: /(?=.*[A-Z])/,
														message: 'Password must contain at least one uppercase letter',
													},
													{
														pattern: /(?=.*\d)/,
														message: 'Password must contain at least one number',
													},
													{
														pattern: /(?=.*[\W_])/,
														message: 'Password must contain at least one special character',
													},
													{
														pattern: /.{8,}/,
														message: 'Password must contain at least 8 letters',
													},
												]}
                    layout="vertical"
                    className="pt-4"
                  >
                    <Input 
                        placeholder="Enter your password"  
                        type={"password"} 
                        onChange={handlePasswordChange}
                        onBlur={handleBlurCount}
                    />
                  </Form.Item>
                  <div className="text-sm text-muted-foreground space-y-1 mt-12 text-left text-[#00000073]">
                    <p>Your password must include:</p>
                    <div className="grid grid-cols-2 gap-4">
                      <ul className="list-disc list-inside pl-4 ">
                        <li style={{ color: validation.hasMinChars ? '#2866BD' : 'inherit' }}>
                          8 letters
                        </li>
                        <li style={{ color: validation.hasNumber ? '#2866BD' : 'inherit' }}>
                          Number
                        </li>
                      </ul>
                      <ul className="list-disc list-inside pl-4">
                        <li style={{ color: validation.hasSpecialChar ? '#2866BD' : 'inherit' }}>
                          Special character
                        </li>
                        <li style={{ color: validation.hasUpperAndLower ? '#2866BD' : 'inherit' }}>
                          Alphabets (both A-Z and a-z)
                        </li>
                      </ul>
                    </div>
                  </div>
                  <Form.Item
                    name="privacyPolicy"
                    className="max-w-md mx-auto pt-4 text-left"
                  >
                    <div className="flex items-center">
                      <Checkbox
                        checked={CheckBox}
                        onChange={handleCheckBox}
                      >
                        <span htmlFor="emailConsent" className="text-sm">
                          I want to receive emails about iCustomer&apos;s product
                          feature updates, marketing best practices, and
                          promotions.
                        </span>
                      </Checkbox>
                    </div>
                  </Form.Item>
                  <Form.Item>
                    <Flex vertical={true} className="gap-3" align="center">
                      <Button
                        type="primary"
                        htmlType={'submit'}
                        className={'w-3/4 mt-4 disabled:cursor-not-allowed'} 
                        disabled={loading}
                      >
                        Create account
                      </Button>
                      <Button
                        htmlType={'button'}
                        className={'w-3/4'}
                        onClick={() => {
                          setManual(false)
                        }}
                      >
                        Go back
                      </Button>
                      <Text className="w-3/4 text-xs text-balance text-left">
                        By creating an account, you agree to our{' '}
                        <Link
                          to="https://www.icustomer.ai/terms-conditions"
                          target="_blank"
                        >
                          Terms of Service
                        </Link>{' '}
                        and have read and acknowledge our{' '}
                        <Link
                          to="https://www.icustomer.ai/privacy-policy"
                          target="_blank"
                        >
                          privacy policy
                        </Link>
                        .
                      </Text>
                    </Flex>
                  </Form.Item>
                </Form>
              </Col>
            </Row>
          </Card>
        </>
      }
    </>
  );
}

export default SignUpManual;