import { gapi } from "gapi-script";
import { useEffect } from "react";
import "./GoogleAuth.css";
import { useNavigate } from "react-router-dom";
import { GoogleLogIn} from "../../services/AuthServices";
import { GoogleLogin, GoogleOAuthProvider } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import { useLocation } from "react-router-dom";
import { message } from "antd";
import { useRecoilState, useRecoilValue } from "recoil";
import { authUserAtom, loginToken } from "../../store/atoms/AuthUserAtoms";
import { setAxiosToken, setAxiosSessionToken } from "../../services/Client";

const GoogleAuth = ({ setIsLoggedIn, invitationDetails, onLogin }) => {
  const commonMail = [ 'hotmail.com', 'outlook.com', 'yahoo.com', 'icloud.com', 'protonmail.com'];
  const { pathname } = useLocation();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const nextUrl = queryParams.get("next");
  const tenantUrl = queryParams.get("tenant");
  const navigate = useNavigate();

  const [jwtToken, setJwtToken] = useRecoilState(loginToken);
  const authUser = useRecoilValue(authUserAtom)
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  const onSuccess = async (response) => {
    try {
      const decoded = jwtDecode(response.credential);
      const { email, given_name, family_name, sub, hd, picture, jti } = decoded;

      if (invitationDetails && invitationDetails.email !== email) {
        message.error("Please use the same invited email")
        return;
      }

      if (commonMail.includes(email?.split("@")[1])) {
        message.error("User with Business Email are allowed to sign-up / login");
      } else {
        localStorage.setItem("username", given_name + " " + family_name);
        localStorage.setItem("profile_url", picture);
        localStorage.setItem("token", jti);
        localStorage.setItem("id", jti);
        localStorage.setItem("email", email);

        let check = await GoogleLogIn({
          email: email,
          username: given_name + " " + family_name,
          googleID: sub,
          organization_name: hd?.replace(".", " "),
          organization_domain: hd,
          name: given_name + "|" + family_name,
          app: import.meta.env.VITE_LOGIN_PAGE,
          role: invitationDetails?.role || "Admin",
          inviteID: pathname === "/sign-up" && queryParams?.get("invitation")
        });

        if (check.data?.status === "success") {
          const { token, sessionToken } = check.data;
          setJwtToken(token);
          setAxiosToken(token);
          
          // Store session token
          // localStorage.setItem('sessionToken', sessionToken);
          setAxiosSessionToken(sessionToken);
          
          setIsLoggedIn(true);
          if (pathname === "/sign-up") {
            navigate("/assistant", { replace: true });
          } else {
            onLogin()
          }
        }

         if(check.data?.status === "error") {
          message.error('Account not found, please contact your organization admin')
        }
      }
    } catch (error) {
      console.error(error);
      message.error('Account not found please contact your organization admin.');
    }
  };

  const onFailure = (err) => {
    console.log("failed", err);
  };

  useEffect(() => {
    const initClient = () => {
      gapi.client.init({
        clientId: clientId,
        scope: "",
      });
    };
    gapi.load("client:auth2", initClient);
  }, []);

  return (
    <GoogleOAuthProvider clientId={clientId}>
      <div className="flex justify-center pb-3">
        <GoogleLogin
          onSuccess={onSuccess}
          onError={onFailure}
          text={`${pathname === "/login" ? "signin_with" : "signup_with"}`}
          size="medium"
          width={200}
          logo_alignment="left"
          shape="pill"
          theme="filled_black"
        />
      </div>
    </GoogleOAuthProvider>
  );
};

export default GoogleAuth;
