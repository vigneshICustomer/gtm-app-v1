import { DatePicker, Select } from "antd";
import dayjs from "dayjs";

const { RangePicker } = DatePicker;
const dateFormat = "MMM DD, YYYY";

const AnalyticsNavbar = ({ type, roas }) => {
  const cohortOptions = [
    { label: "All", value: "all" },
    { label: "Signup Month", value: "signup_month" },
    { label: "First Purchase Type", value: "first_purchase_type" },
    { label: "Location", value: "location" },
    { label: "Acquisition Source", value: "acquisition_source" },
    { label: "Customer Lifetime Stage", value: "customer_lifetime_stage" },
    { label: "Average Order Value (AOV)", value: "average_order_value" },
  ];

  const modelOptions = [
    "First Touch",
    "Custom",
    "Last Touch",
    "Linear",
    "Time Decay",
    "U Shape",
    "W Shape",
  ].map((model) => ({ label: model, value: model }));

  const channelOptions = [
    { label: "All Channels", value: "all" },
    { label: "Instagram Ads", value: "instagram_ads" },
    { label: "Facebook Ads", value: "facebook_ads" },
    { label: "Google Ads", value: "google_ads" },
    { label: "Organic Search", value: "organic_search" },
    { label: "Email Marketing", value: "email_marketing" },
    { label: "Direct Traffic", value: "direct_traffic" },
  ];

  const campaignOptions = [
    { label: "All", value: "all" },
    { label: "Summer Sale 2024", value: "summer_sale_2024" },
    { label: "Black Friday 2024", value: "black_friday_2024" },
    { label: "Holiday Promotions", value: "holiday_promotions" },
    { label: "New Year 2025", value: "new_year_2025" },
    { label: "Spring Clearance", value: "spring_clearance" },
  ];

  const selectDivs = [
    type?.includes("cohort") && {
      name: "Cohort",
      options: cohortOptions,
      defaultValue: "all",
    },
    type?.includes("model") && {
      name: "Select Model",
      options: modelOptions,
      defaultValue: "First Touch",
    },
    type?.includes("channel") && {
      name: "Channel",
      options: channelOptions,
      defaultValue: "instagram_ads",
    },
    type?.includes("campaign") && {
      name: "Campaign",
      options: campaignOptions,
      defaultValue: "all",
    },
  ]?.filter(Boolean);

  return (
    <div className="w-full text-right mb-6">
      <div className="flex items-center gap-4 justify-end">
        <div className="flex items-center gap-2">
          <p className="h5_Regular !text-primary !font-bold">Time Period</p>
          <RangePicker
            defaultValue={
              roas ? [
                dayjs("2024-01-01", "YYYY/MM/DD"),
                dayjs("2024-12-31", "YYYY/MM/DD"),
              ]
              : [
                dayjs("2024-12-24", "YYYY/MM/DD"),
                dayjs("2025-01-09", "YYYY/MM/DD"),
              ]
            }
            format={dateFormat}
          />
        </div>
        {selectDivs?.map((selectDiv, index) => (
          <div className="flex items-center gap-2" key={index}>
            <p className="h5_Regular !text-primary !font-bold">
              {selectDiv?.name || ""}
            </p>
            <Select
              options={selectDiv?.options}
              defaultValue={selectDiv?.defaultValue}
              dropdownStyle={{ minWidth: "fit-content" }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnalyticsNavbar;
