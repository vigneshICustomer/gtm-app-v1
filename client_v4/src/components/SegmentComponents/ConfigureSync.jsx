import React from "react";
import { useRecoilValue } from "recoil";
import { destinationNameAtom } from "../../store";
import SalesforceConfig from "./SalesforceConfig";
import MailchimpConfig from "./MailchimpConfig";

const ConfigureSync = () => {
  const destinationName = useRecoilValue(destinationNameAtom);

  // Render the appropriate configuration component based on the selected destination
  const renderConfig = () => {
    switch (destinationName) {
      case "Salesforce":
        return <SalesforceConfig />;
      case "MailChimp":
        return <MailchimpConfig />;
      default:
        return (
          <div className="h-screen flex items-center justify-center">
            <p className="h4_Medium text-secondary">
              Please select a destination first
            </p>
          </div>
        );
    }
  };

  return renderConfig();
};

export default ConfigureSync;
