/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-undef */
/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import React, { useEffect, useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
	Layout,
	Button,
	Row,
	Col,
	Typography,
	Form,
	Input,
	Space,
	Divider,
	Checkbox,
	Card,
	Flex,
	message
} from 'antd';
import loginPageImage from '../../../assets/images/loginpageImage.png';
import gtmcopilotLogo from '../../../assets/images/gtmCopilotname.svg';
import { MailOutlined, LockOutlined } from '@ant-design/icons';
import crypto from 'crypto-js';
import './Login.css';
import { LoginUser } from '../../../services/AuthServices';
import { setAxiosToken, setAxiosSessionToken } from '../../../services/Client';
import Toaster from '../../../components/Toaster/Toaster';
import GoogleAuth from '../../../components/GoogleAuth/GoogleAuth';
import { useLocation } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import { CheckAndIncreaseTries, InsertIP } from '../../../services/accountLockingServices.js';
import { loginToken } from '../../../store/atoms/AuthUserAtoms';
import { useRecoilState } from 'recoil';

const LogIn = ({ setIsLoggedIn, onLogin }) => {
	const navigate = useNavigate();
	const commonMail = [
		'gmail.com',
		'hotmail.com',
		'outlook.com',
		'yahoo.com',
		'icloud.com',
		'protonmail.com',
	];
	const location = useLocation();
	const queryParams = new URLSearchParams(location.search);

	const fetchData = async () => {
		try {
			const accLockCheck = await InsertIP({});
			idOfIPRef.current = accLockCheck?.data?.[0]?.id || null;
			noOfTriesRef.current = accLockCheck?.data?.[0]?.tries || null;
		} catch (error) {
			console.error("Error fetching data:", error);
		}
	};

	const idOfIPRef = useRef(null);
	const noOfTriesRef = useRef(null);

	useEffect(() => {
		if (jwtToken) {
			try {
				const decodedToken = jwtDecode(jwtToken);
				if (decodedToken?.id) {
					onLogin()
				}
			} catch (error) {
				console.error("Error decoding token:", error);
				setJwtToken(null);
			}
		}
		
		fetchData();  
	}, []);

	const [loading, setLoading] = useState(false);
	const [jwtToken, setJwtToken] = useRecoilState(loginToken);
	const [CheckBox, setCheckBox] = useState(false);
	const [ShowToaster, setShowToaster] = useState(false);
	const [ShowToasterContent, setShowToasterContent] = useState({});
	const { Title, Text } = Typography;
	const { Header, Footer, Content } = Layout;

	const handleCheckBox = e => {
		setCheckBox(e.target.checked);
	};

	const validate = values => {
		if (commonMail.includes(values.email.split('@')[1])) {
			message.error("User with Business Email are allowed to login")
			setLoading(false)
			return false;
		}
		return true;
	};

	const onFinish = async values => {
		try {
			if (noOfTriesRef?.current >= 5) {
				message.error("You have exceeded maximum number of login attempts. Please use Google SSO or try again after 24 hours!");
				return;
			}

			setLoading(true);

			if (!idOfIPRef.current) {
				const accLockCheck = await InsertIP({});
				idOfIPRef.current = accLockCheck?.data?.[0]?.id || null;
			} else {
				const noOfTriesResponse = await CheckAndIncreaseTries({ id: idOfIPRef.current });
				noOfTriesRef.current = noOfTriesResponse?.data?.[0]?.tries || null;
			}

			if (!validate(values)) {
				return;
			}

			// password: crypto.MD5(values.password).toString(),
			const Login = await LoginUser({
				email: values.email,
				password: values?.password?.toString(),
				rememberMe: CheckBox,
			});

			if (Login.data) {
				message?.[Login?.data?.status](Login?.data?.message);
			}

			if (Login.data.status === 'success') {
				if (Login?.data?.token && Login?.data?.sessionToken) {
					const { token, sessionToken } = Login.data;
					
					// Store tokens
					setJwtToken(token);
					// localStorage.setItem('sessionToken', sessionToken);
					
					// Set tokens in axios client
					setAxiosToken(token);
					setAxiosSessionToken(sessionToken);
					
					setIsLoggedIn(true);
					onLogin();
				} else {
					message.error('Authentication failed. Please try again.');
				}
			}
		} catch (error) {
			console.error(error);
			message.error("Please Try Again!");
		} finally {
			setLoading(false);
		}
	};

	return (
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
									{/* <span>New to iCustomer?</span> */}
									<Link to="/sign-up" className={'ml-2.5 text-[#2966BC]'}>
										{/* Sign Up */}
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
						className="w-[52rem] p-8 card text-center
								translate-y-[-10%]"
						styles={{ body: { padding: 0 } }}
					>
						<Row className="flex justify-between">
							<Col span={10} className="text-balance text-left">
								<Title level={1}>Log into iCustomer</Title>
							</Col>
							<Col span={14} className="gutter-row">
								<Form onFinish={onFinish}>
									<Form.Item
										label="Email"
										name="email"
										layout="vertical"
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
										<Input
											placeholder="info@yourmail.com"
											type={'email'}
											prefix={<MailOutlined style={{ marginRight: '1ch' }} />}
										/>
									</Form.Item>

									<Form.Item
										label="Password"
										name="password"
										layout="vertical"
										rules={[
											{
												required: true,
												message: 'Please enter password',
											},
										]}
										className="mt-14"
									>
										<Input
											placeholder="Enter your password"
											type={'password'}
											prefix={<LockOutlined style={{ marginRight: '1ch' }} />}
										/>
									</Form.Item>
									<Flex justify="space-between" className=" mt-14 flex align-middle">
										<Form.Item name="rememberMe" className={'text-start'}>
											<Checkbox checked={CheckBox} onChange={handleCheckBox}>
												Keep me signed in
											</Checkbox>
										</Form.Item>
										<Form.Item className={'text-start'}>
											<Link to={'/forgot-password'} className="text-[#2966BC]">
												Forgot Password?
											</Link>
										</Form.Item>
									</Flex>
									<Form.Item className="w-[100%]">
										<Button
											type="primary"
											htmlType={'submit'}
											className={'w-full disabled:cursor-not-allowed'}
											loading={loading}
											disabled={loading}
										>
											Login
										</Button>
									</Form.Item>
								</Form>
								<Divider plain className={'divider font-semibold pb-7'}>
									OR
								</Divider>
								<GoogleAuth setIsLoggedIn={setIsLoggedIn} onLogin={onLogin} />
							</Col>
						</Row>
					</Card>
				</Content>
				<Footer className="z-[1] flex justify-center">@ All Rights Reserved to iCustomer</Footer>
			</Layout>
		</>
	);
};

export default LogIn;
