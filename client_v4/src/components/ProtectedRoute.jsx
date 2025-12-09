import { useEffect, useState } from "react";
import { Client } from "../services/Client";
import { useNavigate, useLocation } from "react-router-dom";
import { useRecoilState, useRecoilValue } from "recoil";
import { authUserAtom, loginToken } from "../store/atoms/AuthUserAtoms";
import { message, Spin } from "antd";

const ProtectedRoute = ({ children }) => {

    const [loading, setLoading] = useState(true);
    const [authUser, setAuthUser] = useRecoilState(authUserAtom);
    const location = useLocation(); // Get current pathname
    const originalPath = location || '/assistant';
     const [loginTokenkey, setLoginTokenkey] = useRecoilState(loginToken); 

    const navigate = useNavigate();

    const fetchAuthUser = async () => {
        try {
            const { data } = await Client.get("/auth");

            if (!data?.data) {
               setLoginTokenkey(null)
                navigate('/login');
            }
            const authData = data?.data;

            if (authData?.organisation_id) {
                navigate(originalPath);
                setLoading(false)
                console.log("Auth User: ", authData);
            } else {
                message.error("Cannot find your organisation. Please contact us as support@icustomer.ai")
                setLoginTokenkey(null)
                navigate('/login');
            }
            setAuthUser(authData);
        } catch (err) {
            console.error(err);
            setLoginTokenkey(null)
            navigate('/login');
        }
    }

    useEffect(() => {
        setTimeout(() => {
            if (!authUser) {
                fetchAuthUser();
            } else {
                setLoading(false);
            }
        }, 1000);
    }, []);

    if (loading) {
        return (
            <div className="w-screen h-screen flex justify-center items-center">
                <Spin size="large" />
            </div>
        )
    }

    return children;

}

export default ProtectedRoute;