const optionsCountry = [
  { value: "Afghanistan", label: "Afghanistan" },
  { value: "Aland Islands", label: "Aland Islands" },
  { value: "Albania", label: "Albania" },
  { value: "Algeria", label: "Algeria" },
  { value: "American Samoa", label: "American Samoa" },
  { value: "Andorra", label: "Andorra" },
  { value: "Angola", label: "Angola" },
  { value: "Anguilla", label: "Anguilla" },
  { value: "Antarctica", label: "Antarctica" },
  { value: "Antigua and Barbuda", label: "Antigua and Barbuda" },
  { value: "Argentina", label: "Argentina" },
  { value: "Armenia", label: "Armenia" },
  { value: "Aruba", label: "Aruba" },
  { value: "Australia", label: "Australia" },
  { value: "Austria", label: "Austria" },
  { value: "Azerbaijan", label: "Azerbaijan" },
  { value: "Bahamas", label: "Bahamas" },
  { value: "Bahrain", label: "Bahrain" },
  { value: "Bangladesh", label: "Bangladesh" },
  { value: "Barbados", label: "Barbados" },
  { value: "Belarus", label: "Belarus" },
  { value: "Belgium", label: "Belgium" },
  { value: "Belize", label: "Belize" },
  { value: "Benin", label: "Benin" },
  { value: "Bermuda", label: "Bermuda" },
  { value: "Bhutan", label: "Bhutan" },
  { value: "Bolivia", label: "Bolivia" },
  { value: "Bonaire", label: "Bonaire" },
  { value: "Bosnia and Herzegovina", label: "Bosnia and Herzegovina" },
  { value: "Botswana", label: "Botswana" },
  { value: "Bouvet Island", label: "Bouvet Island" },
  { value: "Brazil", label: "Brazil" },
  {
    value: "British Indian Ocean Territory",
    label: "British Indian Ocean Territory",
  },
  { value: "Brunei", label: "Brunei" },
  { value: "Bulgaria", label: "Bulgaria" },
  { value: "Burkina Faso", label: "Burkina Faso" },
  { value: "Burundi", label: "Burundi" },
  { value: "Cape Verde", label: "Cape Verde" },
  { value: "Cambodia", label: "Cambodia" },
  { value: "Cameroon", label: "Cameroon" },
  { value: "Canada", label: "Canada" },
  { value: "Cayman Islands", label: "Cayman Islands" },
  { value: "Central African Republic", label: "Central African Republic" },
  { value: "Chad", label: "Chad" },
  { value: "Chile", label: "Chile" },
  { value: "China", label: "China" },
  { value: "Christmas Island", label: "Christmas Island" },
  { value: "Cocos Islands", label: "Cocos Islands" },
  { value: "Colombia", label: "Colombia" },
  { value: "Comoros", label: "Comoros" },
  { value: "Congo", label: "Congo" },
  { value: "DCR", label: "DCR" },
  { value: "Cook Islands", label: "Cook Islands" },
  { value: "Costa Rica", label: "Costa Rica" },
  { value: "Ivory Coast", label: "Ivory Coast" },
  { value: "Croatia", label: "Croatia" },
  { value: "Cuba", label: "Cuba" },
  { value: "Curacao", label: "Curacao" },
  { value: "Cyprus", label: "Cyprus" },
  { value: "Czech Republic", label: "Czech Republic" },
  { value: "Denmark", label: "Denmark" },
  { value: "Djibouti", label: "Djibouti" },
  { value: "Dominica", label: "Dominica" },
  { value: "Dominican Republic", label: "Dominican Republic" },
  { value: "Ecuador", label: "Ecuador" },
  { value: "Egypt", label: "Egypt" },
  { value: "El Salvador", label: "El Salvador" },
  { value: "Equatorial Guinea", label: "Equatorial Guinea" },
  { value: "Eritrea", label: "Eritrea" },
  { value: "Estonia", label: "Estonia" },
  { value: "Eswatini", label: "Eswatini" },
  { value: "Ethiopia", label: "Ethiopia" },
  { value: "Falkland Islands", label: "Falkland Islands" },
  { value: "Faroe Islands", label: "Faroe Islands" },
  { value: "Fiji", label: "Fiji" },
  { value: "Finland", label: "Finland" },
  { value: "France", label: "France" },
  { value: "French Guiana", label: "French Guiana" },
  { value: "French Polynesia", label: "French Polynesia" },
  {
    value: "French Southern Territories",
    label: "French Southern Territories",
  },
  { value: "Gabon", label: "Gabon" },
  { value: "Gambia", label: "Gambia" },
  { value: "Georgia", label: "Georgia" },
  { value: "Germany", label: "Germany" },
  { value: "Ghana", label: "Ghana" },
  { value: "Gibraltar", label: "Gibraltar" },
  { value: "Greece", label: "Greece" },
  { value: "Greenland", label: "Greenland" },
  { value: "Grenada", label: "Grenada" },
  { value: "Guadeloupe", label: "Guadeloupe" },
  { value: "Guam", label: "Guam" },
  { value: "Guatemala", label: "Guatemala" },
  { value: "Guernsey", label: "Guernsey" },
  { value: "Guinea", label: "Guinea" },
  { value: "Guinea Bissau", label: "Guinea Bissau" },
  { value: "Guyana", label: "Guyana" },
  { value: "Haiti", label: "Haiti" },
  { value: "Heard Island", label: "Heard Island" },
  { value: "Vatican City", label: "Vatican City" },
  { value: "Honduras", label: "Honduras" },
  { value: "Hong Kong", label: "Hong Kong" },
  { value: "Hungary", label: "Hungary" },
  { value: "Iceland", label: "Iceland" },
  { value: "India", label: "India" },
  { value: "Indonesia", label: "Indonesia" },
  { value: "Iran", label: "Iran" },
  { value: "Iraq", label: "Iraq" },
  { value: "Ireland", label: "Ireland" },
  { value: "Isle of Man", label: "Isle of Man" },
  { value: "Israel", label: "Israel" },
  { value: "Italy", label: "Italy" },
  { value: "Jamaica", label: "Jamaica" },
  { value: "Japan", label: "Japan" },
  { value: "Jersey", label: "Jersey" },
  { value: "Jordan", label: "Jordan" },
  { value: "Kazakhstan", label: "Kazakhstan" },
  { value: "Kenya", label: "Kenya" },
  { value: "Kiribati", label: "Kiribati" },
  { value: "North Korea", label: "North Korea" },
  { value: "South Korea", label: "South Korea" },
  { value: "Kuwait", label: "Kuwait" },
  { value: "Kyrgyzstan", label: "Kyrgyzstan" },
  { value: "Laos", label: "Laos" },
  { value: "Latvia", label: "Latvia" },
  { value: "Lebanon", label: "Lebanon" },
  { value: "Lesotho", label: "Lesotho" },
  { value: "Liberia", label: "Liberia" },
  { value: "Libya", label: "Libya" },
  { value: "Liechtenstein", label: "Liechtenstein" },
  { value: "Lithuania", label: "Lithuania" },
  { value: "Luxembourg", label: "Luxembourg" },
  { value: "Macao", label: "Macao" },
  { value: "Madagascar", label: "Madagascar" },
  { value: "Malawi", label: "Malawi" },
  { value: "Malaysia", label: "Malaysia" },
  { value: "Maldives", label: "Maldives" },
  { value: "Mali", label: "Mali" },
  { value: "Malta", label: "Malta" },
  { value: "Marshall Islands", label: "Marshall Islands" },
  { value: "Martinique", label: "Martinique" },
  { value: "Mauritania", label: "Mauritania" },
  { value: "Mauritius", label: "Mauritius" },
  { value: "Mayotte", label: "Mayotte" },
  { value: "Mexico", label: "Mexico" },
  { value: "Micronesia", label: "Micronesia" },
  { value: "Moldova", label: "Moldova" },
  { value: "Monaco", label: "Monaco" },
  { value: "Mongolia", label: "Mongolia" },
  { value: "Montenegro", label: "Montenegro" },
  { value: "Montserrat", label: "Montserrat" },
  { value: "Morocco", label: "Morocco" },
  { value: "Mozambique", label: "Mozambique" },
  { value: "Myanmar", label: "Myanmar" },
  { value: "Namibia", label: "Namibia" },
  { value: "Nauru", label: "Nauru" },
  { value: "Nepal", label: "Nepal" },
  { value: "Netherlands", label: "Netherlands" },
  { value: "Netherlands Antilles", label: "Netherlands Antilles" },
  { value: "New Caledonia", label: "New Caledonia" },
  { value: "New Zealand", label: "New Zealand" },
  { value: "Nicaragua", label: "Nicaragua" },
  { value: "Niger", label: "Niger" },
  { value: "Nigeria", label: "Nigeria" },
  { value: "Niue", label: "Niue" },
  { value: "Norfolk Island", label: "Norfolk Island" },
  { value: "Macedonia", label: "Macedonia" },
  { value: "Northern Mariana Islands", label: "Northern Mariana Islands" },
  { value: "Norway", label: "Norway" },
  { value: "Oman", label: "Oman" },
  { value: "Pakistan", label: "Pakistan" },
  { value: "Palau", label: "Palau" },
  { value: "Palestine", label: "Palestine" },
  { value: "Panama", label: "Panama" },
  { value: "Papua New Guinea", label: "Papua New Guinea" },
  { value: "Paraguay", label: "Paraguay" },
  { value: "Peru", label: "Peru" },
  { value: "Philippines", label: "Philippines" },
  { value: "Pitcairn", label: "Pitcairn" },
  { value: "Poland", label: "Poland" },
  { value: "Portugal", label: "Portugal" },
  { value: "Puerto Rico", label: "Puerto Rico" },
  { value: "Qatar", label: "Qatar" },
  { value: "Réunion", label: "Réunion" },
  { value: "Romania", label: "Romania" },
  { value: "Russian Federation", label: "Russian Federation" },
  { value: "Rwanda", label: "Rwanda" },
  { value: "Saint Barthélemy", label: "Saint Barthélemy" },
  { value: "Saint Helena", label: "Saint Helena" },
  { value: "Saint Kitts and Nevis", label: "Saint Kitts and Nevis" },
  { value: "Saint Lucia", label: "Saint Lucia" },
  { value: "Saint Martin (FR)", label: "Saint Martin (FR)" },
  { value: "Saint Pierre", label: "Saint Pierre" },
  { value: "Saint Vincent", label: "Saint Vincent" },
  { value: "Samoa", label: "Samoa" },
  { value: "San Marino", label: "San Marino" },
  { value: "Sao Tome and Principe", label: "Sao Tome and Principe" },
  { value: "Saudi Arabia", label: "Saudi Arabia" },
  { value: "Senegal", label: "Senegal" },
  { value: "Serbia", label: "Serbia" },
  { value: "Seychelles", label: "Seychelles" },
  { value: "Sierra Leone", label: "Sierra Leone" },
  { value: "Singapore", label: "Singapore" },
  { value: "Sint Maarten (DE)", label: "Sint Maarten (DE)" },
  { value: "Slovakia", label: "Slovakia" },
  { value: "Slovenia", label: "Slovenia" },
  { value: "Solomon Islands", label: "Solomon Islands" },
  { value: "Somalia", label: "Somalia" },
  { value: "South Africa", label: "South Africa" },
  { value: "South Georgia", label: "South Georgia" },
  { value: "South Sudan", label: "South Sudan" },
  { value: "Spain", label: "Spain" },
  { value: "Sri Lanka", label: "Sri Lanka" },
  { value: "Sudan", label: "Sudan" },
  { value: "Suriname", label: "Suriname" },
  { value: "Svalbard", label: "Svalbard" },
  { value: "Sweden", label: "Sweden" },
  { value: "Switzerland", label: "Switzerland" },
  { value: "Syria", label: "Syria" },
  { value: "Taiwan", label: "Taiwan" },
  { value: "Tajikistan", label: "Tajikistan" },
  { value: "Tanzania", label: "Tanzania" },
  { value: "Thailand", label: "Thailand" },
  { value: "Timor-Leste", label: "Timor-Leste" },
  { value: "Togo", label: "Togo" },
  { value: "Tokelau", label: "Tokelau" },
  { value: "Tonga", label: "Tonga" },
  { value: "Trinidad and Tobago", label: "Trinidad and Tobago" },
  { value: "Tunisia", label: "Tunisia" },
  { value: "Turkey", label: "Turkey" },
  { value: "Turkmenistan", label: "Turkmenistan" },
  { value: "Turks and Caicos Islands", label: "Turks and Caicos Islands" },
  { value: "Tuvalu", label: "Tuvalu" },
  { value: "Uganda", label: "Uganda" },
  { value: "Ukraine", label: "Ukraine" },
  { value: "United Arab Emirates", label: "United Arab Emirates" },
  { value: "United Kingdom", label: "United Kingdom" },
  {
    value: "United States Minor Outlying Islands",
    label: "United States Minor Outlying Islands",
  },
  { value: "United States", label: "United States" },
  { value: "Uruguay", label: "Uruguay" },
  { value: "Uzbekistan", label: "Uzbekistan" },
  { value: "Vanuatu", label: "Vanuatu" },
  { value: "Venezuela", label: "Venezuela" },
  { value: "Vietnam", label: "Vietnam" },
  { value: "Virgin Islands (British)", label: "Virgin Islands (British)" },
  { value: "Virgin Islands (U.S.)", label: "Virgin Islands (U.S.)" },
  { value: "Wallis and Futuna", label: "Wallis and Futuna" },
  { value: "Western Sahara", label: "Western Sahara" },
  { value: "Yemen", label: "Yemen" },
  { value: "Zambia", label: "Zambia" },
  { value: "Zimbabwe", label: "Zimbabwe" },
];

const availableIndustry = [
  "Aerospace & Defense",
  "Air Freight & Logistics",
  "Airlines",
  "Auto Components",
  "Automobiles",
  "Banks",
  "Beverages",
  "Biotechnology",
  "Building Products",
  "Capital Markets",
  "Chemicals",
  "Commercial Services & Supplies",
  "Communications Equipment",
  "Construction & Engineering",
  "Construction Materials",
  "Consumer Finance",
  "Containers & Packaging",
  "Distributors",
  "Diversified Consumer Services",
  "Diversified Financial Services",
  "Diversified Telecommunication Services",
  "Electrical Equipment",
  "Electric Utilities",
  "Electronic Equipment, Instruments & Components",
  "Energy Equipment & Services",
  "Entertainment",
  "Equity Real Estate Investment Trusts (REITs)",
  "Food Products",
  "Food & Staples Retailing",
  "Gas Utilities",
  "Government - Private Sector",
  "Government - Public Sector",
  "Health Care Equipment & Supplies",
  "Health Care Providers & Services",
  "Health Care Technology",
  "Hotels, Restaurants & Leisure",
  "Household Durables",
  "Household Products",
  "Independent Power and Renewable Electricity Producers",
  "Industrial Conglomerates",
  "Insurance",
  "Interactive Media & Services",
  "Internet & Direct Marketing Retail",
  "IT Services",
  "Leisure Products",
  "Life Sciences Tools & Services",
  "Machinery",
  "Marine",
  "Media",
  "Metals & Mining",
  "Mortgage Real Estate Investment Trusts (REITs)",
  "Multiline Retail",
  "Multi-Utilities",
  "Oil, Gas & Consumable Fuels",
  "Paper & Forest Products",
  "Personal Products",
  "Pharmaceuticals",
  "Professional Services",
  "Prosthetic",
  "Real Estate Management & Development",
  "Road & Rail",
  "Semiconductors & Semiconductor Equipment",
  "Software",
  "Specialty Retail",
  "Technology Hardware, Storage & Peripherals",
  "Textiles, Apparel & luxury goods",
  "Thrifts & Mortgage Finance",
  "Tobacco",
  "Trading Companies & Distributors",
  "Transportation Infrastructure",
  "Unclassified",
  "Water Utilities",
  "Wireless Telecommunication Services",
];
const industrySubindustriesMap = {
    "Aerospace & Defense": ["Aerospace & Defense"],
    "Air Freight & Logistics": ["Air Freight & Logistics"],
    "Airlines": ["Airlines"],
    "Auto Components": ["Auto Parts & Equipment", "Tires & Rubber"],
    "Automobiles": ["Automobile Manufacturers", "Motorcycle Manufacturers"],
    "Banks": ["Diversified Banks", "Regional Banks"],
    "Beverages": ["Brewers", "Distillers & Vintners", "Soft Drinks"],
    "Biotechnology": ["Biotechnology"],
    "Building Products": ["Building Products"],
    "Capital Markets": [
      "Asset Management & Custody Banks",
      "Diversified Capital Markets",
      "Financial Exchanges & Data",
      "Investment Banking & Brokerage",
    ],
    "Chemicals": [
      "Commodity Chemicals",
      "Diversified Chemicals",
      "Fertilizers & Agricultural Chemicals",
      "Industrial Gases",
      "Specialty Chemicals",
    ],
    "Commercial Services & Supplies": [
      "Commercial Printing",
      "Diversified Support Services",
      "Environmental & Facilities Services",
      "Office Services & Supplies",
      "Security & Alarm Services",
    ],
    "Communications Equipment": ["Communications Equipment"],
    "Construction & Engineering": ["Construction & Engineering"],
    "Construction Materials": ["Construction Materials"],
    "Consumer Finance": ["Consumer Finance"],
    "Containers & Packaging": ["Metal & Glass Containers", "Paper Packaging"],
    "Distributors": ["Distributors"],
    "Diversified Consumer Services": [
      "Education Services",
      "Specialized Consumer Services",
    ],
    "Diversified Financial Services": [
      "Multi-Sector Holdings",
      "Other Diversified Financial Services",
      "Specialized Finance",
    ],
    "Diversified Telecommunication Services": [
      "Alternative Carriers",
      "Integrated Telecommunication Services",
    ],
    "Electrical Equipment": [
      "Electrical Components & Equipment",
      "Heavy Electrical Equipment",
    ],
    "Electric Utilities": ["Electric Utilities"],
    "Electronic Equipment, Instruments & Components": [
      "Electronic Components",
      "Electronic Equipment & Instruments",
      "Electronic Manufacturing Services",
    ],
    "Energy Equipment & Services": [
      "Oil & Gas Drilling",
      "Oil & Gas Equipment & Services",
    ],
    "Entertainment": ["Interactive Home Entertainment", "Movies & Entertainment"],
    "Equity Real Estate Investment Trusts (REITs)": [
      "Diversified Reits",
      "Hotel & Resort Reits",
      "Industrial Reits",
    ],
    "Food Products": ["Agricultural Products", "Packaged Foods & Meats"],
    "Food & Staples Retailing": [
      "Drug Retail",
      "Food Distributors",
      "Food Retail",
      "Hypermarkets & Super Centers",
    ],
    "Gas Utilities": ["Gas Utilities"],
    "Government - Private Sector": ["Civilian Agency", "Non-Profit"],
    "Government - Public Sector": ["Federal", "State & Local"],
    "Health Care Equipment & Supplies": [
      "Health Care Equipment",
      "Health Care Supplies",
    ],
    "Health Care Providers & Services": [
      "Health Care Distributors",
      "Health Care Facilities",
      "Health Care Services",
      "Managed Health Care",
    ],
    "Health Care Technology": ["Health Care Technology"],
    "Hotels, Restaurants & Leisure": [
      "Casinos & Gaming",
      "Hotels, Resorts & Cruise Lines",
      "Leisure Facilities",
      "Restaurants",
    ],
    "Household Durables": [
      "Consumer Electronics",
      "Homebuilding",
      "Home Furnishings",
      "Household Appliances",
      "Housewares & Specialties",
    ],
    "Household Products": ["Household Products"],
    "Independent Power and Renewable Electricity Producers": [
      "Independent Power Producers & Energy Traders",
      "Renewable Electricity",
    ],
    "Industrial Conglomerates": ["Industrial Conglomerates"],
    "Insurance": [
      "Insurance Brokers",
      "Life & Health Insurance",
      "Multi-Line Insurance",
      "Property & Casualty Insurance",
      "Reinsurance",
    ],
    "Interactive Media & Services": ["Interactive Media & Services"],
    "Internet & Direct Marketing Retail": ["Internet & Direct Marketing Retail"],
    "IT Services": [
      "Data Processing & Outsourced Services",
      "Internet Services & Infrastructure",
      "It Consulting & Other Services",
    ],
    "Leisure Products": ["Leisure Products"],
    "Life Sciences Tools & Services": ["Life Sciences Tools & Services"],
    "Machinery": [
      "Agricultural & Farm Machinery",
      "Construction Machinery & Heavy Trucks",
      "Industrial Machinery",
    ],
    "Marine": ["Marine"],
    "Media": ["Advertising", "Broadcasting", "Cable & Satellite", "Publishing"],
    "Metals & Mining": [
      "Aluminum",
      "Copper",
      "Gold",
      "Precious Metals & Minerals",
      "Silver",
      "Steel",
    ],
    "Mortgage Real Estate Investment Trusts (REITs)": ["Mortgage Reits"],
    "Multiline Retail": ["Department Stores", "General Merchandise Stores"],
    "Multi-Utilities": ["Multi-Utilities"],
    "Oil, Gas & Consumable Fuels": [
      "Coal & Consumable Fuels",
      "Integrated Oil & Gas",
      "Oil & Gas Exploration & Production",
      "Oil & Gas Refining & Marketing",
      "Oil & Gas Storage & Transportation",
    ],
    "Paper & Forest Products": ["Forest Products", "Paper Products"],
    "Personal Products": ["Personal Products"],
    "Pharmaceuticals": ["Pharmaceuticals"],
    "Professional Services": [
      "Human Resource & Employment Services",
      "Research & Consulting Services",
    ],
    "Prosthetic": ["Prosthetic"],
    "Real Estate Management & Development": [
      "Diversified Real Estate Activities",
      "Real Estate Development",
      "Real Estate Operating Companies",
      "Real Estate Services",
    ],
    "Road & Rail": ["Railroads", "Trucking"],
    "Semiconductors & Semiconductor Equipment": [
      "Semiconductor Equipment",
      "Semiconductors",
    ],
    "Software": ["Application Software", "Systems Software"],
    "Specialty Retail": [
      "Apparel Retail",
      "Automotive Retail",
      "Computer & Electronics Retail",
      "Home Improvement Retail",
      "Specialty Stores",
    ],
    "Technology Hardware, Storage & Peripherals": [
      "Technology Hardware, Storage & Peripherals",
    ],
    "Textiles, Apparel & luxury goods": [
      "Apparel, Accessories & Luxury Goods",
      "Footwear",
      "Textiles",
    ],
    "Thrifts & Mortgage Finance": ["Thrifts & Mortgage Finance"],
    "Tobacco": ["Tobacco"],
    "Trading Companies & Distributors": ["Trading Companies & Distributors"],
    "Transportation Infrastructure": [
      "Airport Services",
      "Highways & Railtracks",
      "Marine Ports & Services",
    ],
    "Unclassified": ["Unclassified"],
    "Water Utilities": ["Water Utilities"],
    "Wireless Telecommunication Services": [
      "Wireless Telecommunication Services",
    ],
  };

const optionsIndustry = [
  { value: "10101010", label: "Oil & Gas Drilling" },
  { value: "10101020", label: "Oil & Gas Equipment & Services" },
  { value: "10102010", label: "Integrated Oil & Gas" },
  { value: "10102020", label: "Oil & Gas Exploration & Production" },
  { value: "10102030", label: "Oil & Gas Refining & Marketing" },
  { value: "10102040", label: "Oil & Gas Storage & Transportation" },
  { value: "10102050", label: "Coal & Consumable Fuels" },
  { value: "15101010", label: "Commodity Chemicals" },
  { value: "15101020", label: "Diversified Chemicals" },
  { value: "15101030", label: "Fertilizers & Agricultural Chemicals" },
  { value: "15101040", label: "Industrial Gases" },
  { value: "15101050", label: "Specialty Chemicals" },
  { value: "15102010", label: "Construction Materials" },
  { value: "15103010", label: "Metal & Glass Containers" },
  { value: "15103020", label: "Paper Packaging" },
  { value: "15104010", label: "Aluminum" },
  { value: "15104020", label: "Diversified Metals & Mining" },
  { value: "15104025", label: "Copper" },
  { value: "15104030", label: "Gold" },
  { value: "15104040", label: "Precious Metals & Minerals" },
  { value: "15104045", label: "Silver" },
  { value: "15104050", label: "Steel" },
  { value: "15105010", label: "Forest Products" },
  { value: "15105020", label: "Paper Products" },
  { value: "20101010", label: "Aerospace & Defense" },
  { value: "20102010", label: "Building Products" },
  { value: "20103010", label: "Construction & Engineering" },
  { value: "20104010", label: "Electrical Components & Equipment" },
  { value: "20104020", label: "Heavy Electrical Equipment" },
  { value: "20105010", label: "Industrial Conglomerates" },
  { value: "20106010", label: "Construction Machinery & Heavy Trucks" },
  { value: "20106015", label: "Agricultural & Farm Machinery" },
  { value: "20106020", label: "Industrial Machinery" },
  { value: "20107010", label: "Trading Companies & Distributors" },
  { value: "20201010", label: "Commercial Printing" },
  { value: "20201050", label: "Environmental & Facilities Services" },
  { value: "20201060", label: "Office Services & Supplies" },
  { value: "20201070", label: "Diversified Support Services" },
  { value: "20201080", label: "Security & Alarm Services" },
  { value: "20202010", label: "Human Resource & Employment Services" },
  { value: "20202020", label: "Research & Consulting Services" },
  { value: "20301010", label: "Air Freight & Logistics" },
  { value: "20302010", label: "Airlines" },
  { value: "20303010", label: "Marine" },
  { value: "20304010", label: "Railroads" },
  { value: "20304020", label: "Trucking" },
  { value: "20305010", label: "Airport Services" },
  { value: "20305020", label: "Highways & Railtracks" },
  { value: "20305030", label: "Marine Ports & Services" },
  { value: "25101010", label: "Auto Parts & Equipment" },
  { value: "25101020", label: "Tires & Rubber" },
  { value: "25102010", label: "Automobile Manufacturers" },
  { value: "25102020", label: "Motorcycle Manufacturers" },
  { value: "25201010", label: "Consumer Electronics" },
  { value: "25201020", label: "Home Furnishings" },
  { value: "25201030", label: "Homebuilding" },
  { value: "25201040", label: "Household Appliances" },
  { value: "25201050", label: "Housewares & Specialties" },
  { value: "25202010", label: "Leisure Products" },
  { value: "25203010", label: "Apparel, Accessories & Luxury Goods" },
  { value: "25203020", label: "Footwear" },
  { value: "25203030", label: "Textiles" },
  { value: "25301010", label: "Casinos & Gaming" },
  { value: "25301020", label: "Hotels, Resorts & Cruise Lines" },
  { value: "25301030", label: "Leisure Facilities" },
  { value: "25301040", label: "Restaurants" },
  { value: "25302010", label: "Education Services" },
  { value: "25302020", label: "Specialized Consumer Services" },
  { value: "25501010", label: "Distributors" },
  { value: "25502020", label: "Internet & Direct Marketing Retail" },
  { value: "25503010", label: "Department Stores" },
  { value: "25503020", label: "General Merchandise Stores" },
  { value: "25504010", label: "Apparel Retail" },
  { value: "25504020", label: "Computer & Electronics Retail" },
  { value: "25504030", label: "Home Improvement Retail" },
  { value: "25504040", label: "Specialty Stores" },
  { value: "25504050", label: "Automotive Retail" },
  { value: "25504060", label: "Homefurnishing Retail" },
  { value: "30101010", label: "Drug Retail" },
  { value: "30101020", label: "Food Distributors" },
  { value: "30101030", label: "Food Retail" },
  { value: "30101040", label: "Hypermarkets & Super Centers" },
  { value: "30201010", label: "Brewers" },
  { value: "30201020", label: "Distillers & Vintners" },
  { value: "30201030", label: "Soft Drinks" },
  { value: "30202010", label: "Agricultural Products" },
  { value: "30202030", label: "Packaged Foods & Meats" },
  { value: "30203010", label: "Tobacco" },
  { value: "30301010", label: "Household Products" },
  { value: "30302010", label: "Personal Products" },
  { value: "35101010", label: "Health Care Equipment" },
  { value: "35101020", label: "Health Care Supplies" },
  { value: "35102010", label: "Health Care Distributors" },
  { value: "35102015", label: "Health Care Services" },
  { value: "35102020", label: "Health Care Facilities" },
  { value: "35102030", label: "Managed Health Care" },
  { value: "35103010", label: "Health Care Technology" },
  { value: "35201010", label: "Biotechnology" },
  { value: "35202010", label: "Pharmaceuticals" },
  { value: "35203010", label: "Life Sciences Tools & Services" },
  { value: "40101010", label: "Diversified Banks" },
  { value: "40101015", label: "Regional Banks" },
  { value: "40102010", label: "Thrifts & Mortgage Finance" },
  { value: "40201020", label: "Other Diversified Financial Services" },
  { value: "40201030", label: "Multi-Sector Holdings" },
  { value: "40201040", label: "Specialized Finance" },
  { value: "40202010", label: "Consumer Finance" },
  { value: "40203010", label: "Asset Management & Custody Banks" },
  { value: "40203020", label: "Investment Banking & Brokerage" },
  { value: "40203030", label: "Diversified Capital Markets" },
  { value: "40203040", label: "Financial Exchanges & Data" },
  { value: "40204010", label: "Mortgage REITs" },
  { value: "40301010", label: "Insurance Brokers" },
  { value: "40301020", label: "Life & Health Insurance" },
  { value: "40301030", label: "Multi-line Insurance" },
  { value: "40301040", label: "Property & Casualty Insurance" },
  { value: "40301050", label: "Reinsurance" },
  { value: "45102010", label: "IT Consulting & Other Services" },
  { value: "45102020", label: "Data Processing & Outsourced Services" },
  { value: "45102030", label: "Internet Services & Infrastructure" },
  { value: "45103010", label: "Application Software" },
  { value: "45103020", label: "Systems Software" },
  { value: "45201020", label: "Communications Equipment" },
  { value: "45202030", label: "Technology Hardware, Storage & Peripherals" },
  { value: "45203010", label: "Electronic Equipment & Instruments" },
  { value: "45203015", label: "Electronic Components" },
  { value: "45203020", label: "Electronic Manufacturing Services" },
  { value: "45203030", label: "Technology Distributors" },
  { value: "45301010", label: "Semiconductor Equipment" },
  { value: "45301020", label: "Semiconductors" },
  { value: "50101010", label: "Alternative Carriers" },
  { value: "50101020", label: "Integrated Telecommunication Services" },
  { value: "50102010", label: "Wireless Telecommunication Services" },
  { value: "50201010", label: "Advertising" },
  { value: "50201020", label: "Broadcasting" },
  { value: "50201030", label: "Cable & Satellite" },
  { value: "50201040", label: "Publishing" },
  { value: "50202010", label: "Movies & Entertainment" },
  { value: "50202020", label: "Interactive Home Entertainment" },
  { value: "50203010", label: "Interactive Media & Services" },
  { value: "55101010", label: "Electric Utilities" },
  { value: "55102010", label: "Gas Utilities" },
  { value: "55103010", label: "Multi-Utilities" },
  { value: "55104010", label: "Water Utilities" },
  { value: "55105010", label: "Independent Power Producers & Energy Traders" },
  { value: "55105020", label: "Renewable Electricity" },
  { value: "60101010", label: "Diversified REITs" },
  { value: "60101020", label: "Industrial REITs" },
  { value: "60101030", label: "Hotel & Resort REITs" },
  { value: "60101040", label: "Office REITs" },
  { value: "60101050", label: "Health Care REITs" },
  { value: "60101060", label: "Residential REITs" },
  { value: "60101070", label: "Retail REITs" },
  { value: "60101080", label: "Specialized REITs" },
  { value: "60102010", label: "Diversified Real Estate Activities" },
  { value: "60102020", label: "Real Estate Operating Companies" },
  { value: "60102030", label: "Real Estate Development" },
  { value: "60102040", label: "Real Estate Services" },
];

const searchFilterIndustry = availableIndustry.map((label) => ({
  value: label,
  label,
}));

const optionsRevenueRange = [
  { value: "$0-$1M", label: "$0-$1M" },
  { value: "$1M-$10M", label: "$1M-$10M" },
  { value: "$10M-$50M", label: "$10M-$50M" },
  { value: "$50M-$100M", label: "$50M-$100M" },
  { value: "$100M-$250M", label: "$100M-$250M" },
  { value: "$250M-$500M", label: "$250M-$500M" },
  { value: "$500M-$1B", label: "$500M-$1B" },
  { value: "$1B-$10B", label: "$1B-$10B" },
  { value: "$10B+", label: "$10B+" },
];
const keywords = [];

const optionsEmployeeRange = [
  { value: "Soho", label: "1-9" },
  { value: "Small", label: "10-99" },
  { value: "Medium", label: "100-499" },
  { value: "Medium Large", label: "500-999" },
  { value: "Enterprise", label: "1000+" },
];
const empMap = {
  Soho: "1-9",
  Small: "10-99",
  Medium: "100-499",
  "Medium Large": "500-999",
  Enterprise: "1000+",
};

const optionsCompany = [
  { value: "B2B", label: "B2B" },
  { value: "B2C", label: "B2C" },
];

const optionsTechnology = [
  // { value: "Salesforce", label: "Salesforce" },
  // { value: "Confluence", label: "Confluence" },
  // { value: "Marketo", label: "Marketo" },
  // { value: "TEST", label: "TEST" },
  { value: "100 Shopify Products", label: "100 Shopify Products" },
  { value: "123FormBuilder", label: "123FormBuilder" },
  {
    value: "1and1 Ionos Website Builder",
    label: "1and1 Ionos Website Builder",
  },
  { value: "1and1 Website Builder", label: "1and1 Website Builder" },
  { value: "2Checkout", label: "2Checkout" },
  { value: "AB Tasty", label: "AB Tasty" },
  { value: "ABAP", label: "ABAP" },
  { value: "accessiBe", label: "accessiBe" },
  { value: "Active Campaign", label: "Active Campaign" },
  { value: "Acuity Scheduling", label: "Acuity Scheduling" },
  {
    value: "Acxiom (Unspecified Product)",
    label: "Acxiom (Unspecified Product)",
  },
  { value: "AddEvent", label: "AddEvent" },
  { value: "AddThis", label: "AddThis" },
  { value: "AddThisEvent", label: "AddThisEvent" },
  {
    value: "Adobe (Unspecified Product)",
    label: "Adobe (Unspecified Product)",
  },
  { value: "Adobe Acrobat Pro", label: "Adobe Acrobat Pro" },
  { value: "Adobe After Effects CC", label: "Adobe After Effects CC" },
  { value: "Adobe Analytics", label: "Adobe Analytics" },
  { value: "Adobe Audience Manager", label: "Adobe Audience Manager" },
  { value: "Adobe Business Catalyst", label: "Adobe Business Catalyst" },
  { value: "Adobe Captivate", label: "Adobe Captivate" },
  { value: "Adobe CQ", label: "Adobe CQ" },
  { value: "Adobe Creative Cloud", label: "Adobe Creative Cloud" },
  {
    value: "Adobe Digital Marketing Suite",
    label: "Adobe Digital Marketing Suite",
  },
  { value: "Adobe Dreamweaver", label: "Adobe Dreamweaver" },
  { value: "Adobe DTM", label: "Adobe DTM" },
  { value: "Adobe Experience Manager", label: "Adobe Experience Manager" },
  { value: "Adobe Illustrator", label: "Adobe Illustrator" },
  { value: "Adobe InDesign", label: "Adobe InDesign" },
  { value: "Adobe Marketing Cloud", label: "Adobe Marketing Cloud" },
  { value: "Adobe Photoshop CC", label: "Adobe Photoshop CC" },
  { value: "Adobe Premiere Pro CC", label: "Adobe Premiere Pro CC" },
  { value: "Adobe Shockwave", label: "Adobe Shockwave" },
  { value: "Adobe Target Standard", label: "Adobe Target Standard" },
  { value: "Adobe Typekit", label: "Adobe Typekit" },
  { value: "ADP (Unspecified Product)", label: "ADP (Unspecified Product)" },
  { value: "ADP Payroll", label: "ADP Payroll" },
  { value: "AdRoll", label: "AdRoll" },
  { value: "Agilent Technologies", label: "Agilent Technologies" },
  { value: "Ajax", label: "Ajax" },
  {
    value: "Akamai (Unspecified Product)",
    label: "Akamai (Unspecified Product)",
  },
  { value: "Akamai CDN", label: "Akamai CDN" },
  { value: "Akamai DNS", label: "Akamai DNS" },
  { value: "Akamai Edge", label: "Akamai Edge" },
  { value: "Akamai Hosting", label: "Akamai Hosting" },
  { value: "Alteryx", label: "Alteryx" },
  {
    value: "Altium (Unspecified Product)",
    label: "Altium (Unspecified Product)",
  },
  { value: "Amadeus e-Retail", label: "Amadeus e-Retail" },
  { value: "Amazon", label: "Amazon" },
  { value: "Amazon AWS", label: "Amazon AWS" },
  {
    value: "Amazon AWS Identity and Access Management (IAM)",
    label: "Amazon AWS Identity and Access Management (IAM)",
  },
  { value: "Amazon CloudFront", label: "Amazon CloudFront" },
  { value: "Amazon Cloudwatch", label: "Amazon Cloudwatch" },
  { value: "Amazon DynamoDB", label: "Amazon DynamoDB" },
  { value: "Amazon EC2", label: "Amazon EC2" },
  {
    value: "Amazon Elastic Load Balancing",
    label: "Amazon Elastic Load Balancing",
  },
  { value: "Amazon Payments", label: "Amazon Payments" },
  { value: "Amazon Redshift", label: "Amazon Redshift" },
  {
    value: "Amazon Relational Database Service (RDS)",
    label: "Amazon Relational Database Service (RDS)",
  },
  { value: "Amazon Route 53", label: "Amazon Route 53" },
  { value: "Amazon S3", label: "Amazon S3" },
  { value: "Amazon Web Hosting", label: "Amazon Web Hosting" },
  { value: "American Express", label: "American Express" },
  { value: "Amobee DMP", label: "Amobee DMP" },
  { value: "Android OS", label: "Android OS" },
  { value: "Android SDK", label: "Android SDK" },
  { value: "AngularJS", label: "AngularJS" },
  { value: "Ansible", label: "Ansible" },
  { value: "ANSYS", label: "ANSYS" },
  {
    value: "Apache (Unspecified Product)",
    label: "Apache (Unspecified Product)",
  },
  { value: "Apache ActiveMQ", label: "Apache ActiveMQ" },
  { value: "Apache Cassandra", label: "Apache Cassandra" },
  { value: "Apache Hadoop", label: "Apache Hadoop" },
  { value: "Apache Hbase", label: "Apache Hbase" },
  { value: "Apache Hive", label: "Apache Hive" },
  { value: "Apache HTTP Server", label: "Apache HTTP Server" },
  { value: "Apache JMeter", label: "Apache JMeter" },
  { value: "Apache Kafka", label: "Apache Kafka" },
  { value: "Apache Lucene", label: "Apache Lucene" },
  { value: "Apache Mesos", label: "Apache Mesos" },
  { value: "Apache Oozie", label: "Apache Oozie" },
  { value: "Apache Pig", label: "Apache Pig" },
  { value: "Apache Solr", label: "Apache Solr" },
  { value: "Apache Spark", label: "Apache Spark" },
  { value: "Apache Storm", label: "Apache Storm" },
  { value: "Apache Tomcat", label: "Apache Tomcat" },
  { value: "AppDynamics", label: "AppDynamics" },
  { value: "Appier", label: "Appier" },
  {
    value: "Apple (Unspecified Product)",
    label: "Apple (Unspecified Product)",
  },
  { value: "Apple Final Cut Pro", label: "Apple Final Cut Pro" },
  { value: "Apple iPhone", label: "Apple iPhone" },
  { value: "Apple Pay", label: "Apple Pay" },
  { value: "Apple xCode", label: "Apple xCode" },
  { value: "AppNexus", label: "AppNexus" },
  { value: "ArcGIS Platform", label: "ArcGIS Platform" },
  {
    value: "Ariba (Unspecified Product)",
    label: "Ariba (Unspecified Product)",
  },
  { value: "Ariba Payables", label: "Ariba Payables" },
  { value: "Articulate Storyline", label: "Articulate Storyline" },
  { value: "Aruba", label: "Aruba" },
  { value: "ASP.NET", label: "ASP.NET" },
  { value: "AspDotNetStorefront", label: "AspDotNetStorefront" },
  {
    value: "Atlassian (Unspecified Product)",
    label: "Atlassian (Unspecified Product)",
  },
  { value: "Atlassian Bamboo", label: "Atlassian Bamboo" },
  { value: "Atlassian Bitbucket", label: "Atlassian Bitbucket" },
  { value: "Atlassian Confluence", label: "Atlassian Confluence" },
  { value: "Atlassian JIRA", label: "Atlassian JIRA" },
  { value: "AudioEye", label: "AudioEye" },
  { value: "AutoCAD", label: "AutoCAD" },
  {
    value: "Autodesk (Unspecified Product)",
    label: "Autodesk (Unspecified Product)",
  },
  { value: "Autodesk Inventor", label: "Autodesk Inventor" },
  { value: "Autodesk Maya", label: "Autodesk Maya" },
  {
    value: "Avaya (Unspecified Product)",
    label: "Avaya (Unspecified Product)",
  },
  { value: "AWeber Email", label: "AWeber Email" },
  { value: "AWS CloudFormation", label: "AWS CloudFormation" },
  { value: "AWS Global Accelerator", label: "AWS Global Accelerator" },
  { value: "AWS Lambda", label: "AWS Lambda" },
  { value: "Axure RP", label: "Axure RP" },
  { value: "Azure DNS", label: "Azure DNS" },
  { value: "Azure Hosting", label: "Azure Hosting" },
  { value: "Azure Redis Cache", label: "Azure Redis Cache" },
  { value: "Balsamiq", label: "Balsamiq" },
  { value: "Bancontact", label: "Bancontact" },
  { value: "Basecamp", label: "Basecamp" },
  { value: "Bazaarvoice", label: "Bazaarvoice" },
  { value: "Big Cartel", label: "Big Cartel" },
  { value: "BigCommerce", label: "BigCommerce" },
  {
    value: "Bing Universal Event Tracking",
    label: "Bing Universal Event Tracking",
  },
  { value: "Bizo", label: "Bizo" },
  { value: "BizTalk Server", label: "BizTalk Server" },
  { value: "BlackBerry", label: "BlackBerry" },
  { value: "BlackLine", label: "BlackLine" },
  { value: "Bloomberg", label: "Bloomberg" },
  { value: "Blue Coat", label: "Blue Coat" },
  { value: "BlueKai", label: "BlueKai" },
  { value: "BMC Control-M", label: "BMC Control-M" },
  { value: "BMC Software", label: "BMC Software" },
  { value: "BootstrapCDN", label: "BootstrapCDN" },
  { value: "Braintree", label: "Braintree" },
  { value: "Brightcove", label: "Brightcove" },
  { value: "Brivity", label: "Brivity" },
  { value: "Brocade", label: "Brocade" },
  { value: "Bugzilla", label: "Bugzilla" },
  { value: "BV Commerce", label: "BV Commerce" },
  { value: "C#", label: "C#" },
  { value: "CA Agile Central", label: "CA Agile Central" },
  { value: "Canonical Ubuntu", label: "Canonical Ubuntu" },
  { value: "Cart Functionality", label: "Cart Functionality" },
  { value: "CATIA", label: "CATIA" },
  { value: "CCBill", label: "CCBill" },
  { value: "Celerant", label: "Celerant" },
  { value: "CentOS", label: "CentOS" },
  { value: "Chaty Premio", label: "Chaty Premio" },
  { value: "Checkout.com", label: "Checkout.com" },
  { value: "Chef", label: "Chef" },
  {
    value: "Cisco Adaptive Security Appliances",
    label: "Cisco Adaptive Security Appliances",
  },
  { value: "Cisco Catalyst 65", label: "Cisco Catalyst 65" },
  { value: "Cisco Catalyst Switches", label: "Cisco Catalyst Switches" },
  { value: "Cisco Firewalls", label: "Cisco Firewalls" },
  {
    value: "Cisco Identity Services Engine",
    label: "Cisco Identity Services Engine",
  },
  { value: "Cisco Jabber", label: "Cisco Jabber" },
  { value: "Cisco Nexus 7000", label: "Cisco Nexus 7000" },
  { value: "Cisco Nexus Switches", label: "Cisco Nexus Switches" },
  { value: "Cisco Routers", label: "Cisco Routers" },
  { value: "Cisco Switches", label: "Cisco Switches" },
  { value: "Cisco VoIP", label: "Cisco VoIP" },
  { value: "Cisco WebEx", label: "Cisco WebEx" },
  {
    value: "Citrix (Unspecified Product)",
    label: "Citrix (Unspecified Product)",
  },
  { value: "Citrix NetScaler", label: "Citrix NetScaler" },
  { value: "Citrix Virtual Apps", label: "Citrix Virtual Apps" },
  { value: "Citrix Virtual Desktops", label: "Citrix Virtual Desktops" },
  { value: "Clarivate MarkMonitor", label: "Clarivate MarkMonitor" },
  { value: "ClickCertain", label: "ClickCertain" },
  { value: "ClickFunnels", label: "ClickFunnels" },
  { value: "ClickTale", label: "ClickTale" },
  { value: "Cloudera", label: "Cloudera" },
  { value: "Cloudera Impala", label: "Cloudera Impala" },
  { value: "CloudFlare CDN", label: "CloudFlare CDN" },
  { value: "Cloudflare Hosting", label: "Cloudflare Hosting" },
  { value: "Cloudflare Insights", label: "Cloudflare Insights" },
  { value: "Cloudflare Rocket Loader", label: "Cloudflare Rocket Loader" },
  { value: "Cloudflare Web Analytics", label: "Cloudflare Web Analytics" },
  { value: "CNC Software", label: "CNC Software" },
  { value: "COBOL", label: "COBOL" },
  {
    value: "Commvault (Unspecified Product)",
    label: "Commvault (Unspecified Product)",
  },
  { value: "Comodo UserTrust", label: "Comodo UserTrust" },
  { value: "comScore", label: "comScore" },
  {
    value: "Concur (Unspecified Product)",
    label: "Concur (Unspecified Product)",
  },
  { value: "Concur Expense", label: "Concur Expense" },
  { value: "Concur Travel", label: "Concur Travel" },
  { value: "Constant Contact", label: "Constant Contact" },
  { value: "Contact Form 7", label: "Contact Form 7" },
  { value: "Content Square", label: "Content Square" },
  { value: "Convert", label: "Convert" },
  { value: "Corel", label: "Corel" },
  { value: "Crazy Egg", label: "Crazy Egg" },
  { value: "CrazyEgg", label: "CrazyEgg" },
  { value: "Crestron", label: "Crestron" },
  { value: "Criteo", label: "Criteo" },
  { value: "Criteo Direct Bidder", label: "Criteo Direct Bidder" },
  { value: "CS Cart", label: "CS Cart" },
  { value: "CSC Corptax", label: "CSC Corptax" },
  { value: "Cucumber", label: "Cucumber" },
  { value: "Cvent", label: "Cvent" },
  { value: "Dassault SOLIDWORKS", label: "Dassault SOLIDWORKS" },
  {
    value: "Dassault Systemes (Unspecified Product)",
    label: "Dassault Systemes (Unspecified Product)",
  },
  { value: "Datadog", label: "Datadog" },
  { value: "Debian", label: "Debian" },
  { value: "Demandware", label: "Demandware" },
  { value: "DigiCert", label: "DigiCert" },
  { value: "Digital Showroom", label: "Digital Showroom" },
  { value: "DNN Software", label: "DNN Software" },
  { value: "DNS Made Easy", label: "DNS Made Easy" },
  { value: "Docker", label: "Docker" },
  { value: "DocuSign", label: "DocuSign" },
  { value: "Dropbox", label: "Dropbox" },
  { value: "Drupal", label: "Drupal" },
  { value: "Duda", label: "Duda" },
  {
    value: "Dynatrace (Unspecified Product)",
    label: "Dynatrace (Unspecified Product)",
  },
  { value: "DynDNS", label: "DynDNS" },
  { value: "Eclipse IDE", label: "Eclipse IDE" },
  { value: "Elasticsearch", label: "Elasticsearch" },
  { value: "Eloqua", label: "Eloqua" },
  { value: "Enterprise JavaBeans (EJB)", label: "Enterprise JavaBeans (EJB)" },
  {
    value: "Epicor (Unspecified Product)",
    label: "Epicor (Unspecified Product)",
  },
  { value: "ESRI (Unspecified Product)", label: "ESRI (Unspecified Product)" },
  { value: "ETAP", label: "ETAP" },
  { value: "Eventbrite", label: "Eventbrite" },
  { value: "ExactTarget Email", label: "ExactTarget Email" },
  { value: "ExpertRec", label: "ExpertRec" },
  { value: "ExpressionEngine", label: "ExpressionEngine" },
  { value: "F5 BIG-IP", label: "F5 BIG-IP" },
  { value: "F5 Networks", label: "F5 Networks" },
  {
    value: "Facebook Conversion Tracking",
    label: "Facebook Conversion Tracking",
  },
  { value: "Facebook Custom Audiences", label: "Facebook Custom Audiences" },
  { value: "Facebook Customer Chat SDK", label: "Facebook Customer Chat SDK" },
  {
    value: "Facebook Web Custom Audiences",
    label: "Facebook Web Custom Audiences",
  },
  { value: "Facebook Widget", label: "Facebook Widget" },
  { value: "Facebook-Domain-Insights", label: "Facebook-Domain-Insights" },
  { value: "Facebook-for-Websites", label: "Facebook-for-Websites" },
  { value: "Facebook-Like", label: "Facebook-Like" },
  { value: "Facebook-SDK", label: "Facebook-SDK" },
  { value: "FareHarbor", label: "FareHarbor" },
  { value: "Fastly", label: "Fastly" },
  { value: "FileMaker", label: "FileMaker" },
  { value: "Findify", label: "Findify" },
  { value: "Flask", label: "Flask" },
  { value: "FlexSlider", label: "FlexSlider" },
  { value: "Flodesk", label: "Flodesk" },
  { value: "Font Awesome", label: "Font Awesome" },
  { value: "Forcepoint", label: "Forcepoint" },
  { value: "ForeSee Results", label: "ForeSee Results" },
  { value: "Format", label: "Format" },
  { value: "Fortinet", label: "Fortinet" },
  { value: "Fortran", label: "Fortran" },
  { value: "FullCalendar", label: "FullCalendar" },
  { value: "Gandi", label: "Gandi" },
  {
    value: "Genesys (Unspecified Product)",
    label: "Genesys (Unspecified Product)",
  },
  { value: "GeoTrust", label: "GeoTrust" },
  { value: "Ghost", label: "Ghost" },
  { value: "Git", label: "Git" },
  { value: "GitHub", label: "GitHub" },
  { value: "GitLab", label: "GitLab" },
  { value: "GlobalSign", label: "GlobalSign" },
  { value: "Gnuboard", label: "Gnuboard" },
  { value: "GoDaddy Hosting", label: "GoDaddy Hosting" },
  { value: "GoDaddy Website Builder", label: "GoDaddy Website Builder" },
  { value: "Google", label: "Google" },
  { value: "Google Ad Manager", label: "Google Ad Manager" },
  { value: "Google Ads", label: "Google Ads" },
  { value: "Google AdSense", label: "Google AdSense" },
  { value: "Google AdWords Conversion", label: "Google AdWords Conversion" },
  { value: "Google Analytics", label: "Google Analytics" },
  { value: "Google API", label: "Google API" },
  { value: "Google Cloud", label: "Google Cloud" },
  { value: "Google Content Experiments", label: "Google Content Experiments" },
  { value: "Google Conversion Tracking", label: "Google Conversion Tracking" },
  { value: "Google Docs", label: "Google Docs" },
  { value: "Google Drive", label: "Google Drive" },
  { value: "Google Font API", label: "Google Font API" },
  { value: "Google G Suite", label: "Google G Suite" },
  { value: "Google Golang", label: "Google Golang" },
  { value: "Google Hosted jQuery", label: "Google Hosted jQuery" },
  { value: "Google Hosted Libraries", label: "Google Hosted Libraries" },
  { value: "Google Maps", label: "Google Maps" },
  { value: "Google Marketing Platform", label: "Google Marketing Platform" },
  { value: "Google My Business", label: "Google My Business" },
  { value: "Google Optimize 360", label: "Google Optimize 360" },
  { value: "Google Pay", label: "Google Pay" },
  { value: "Google Plus One", label: "Google Plus One" },
  { value: "Google Remarketing", label: "Google Remarketing" },
  { value: "Google Search Appliance", label: "Google Search Appliance" },
  { value: "Google Sheets", label: "Google Sheets" },
  { value: "Google Tag Manager", label: "Google Tag Manager" },
  { value: "Google Translate Widget", label: "Google Translate Widget" },
  { value: "Grafana", label: "Grafana" },
  { value: "GraphQL", label: "GraphQL" },
  { value: "Gravatar", label: "Gravatar" },
  { value: "Gravity Forms", label: "Gravity Forms" },
  { value: "Groove.CM", label: "Groove.CM" },
  { value: "HashiCorp Terraform", label: "HashiCorp Terraform" },
  { value: "Heap", label: "Heap" },
  { value: "Hibu CMS", label: "Hibu CMS" },
  { value: "HighLevel", label: "HighLevel" },
  { value: "Homestead", label: "Homestead" },
  { value: "Hootsuite", label: "Hootsuite" },
  { value: "Hortonworks", label: "Hortonworks" },
  { value: "Hotjar", label: "Hotjar" },
  { value: "HP-UX", label: "HP-UX" },
  { value: "HPE Servers", label: "HPE Servers" },
  { value: "HTML", label: "HTML" },
  { value: "Hubspot", label: "Hubspot" },
  { value: "Hubspot Forms", label: "Hubspot Forms" },
  { value: "HubSpot Marketing Hub", label: "HubSpot Marketing Hub" },
  { value: "Hudson", label: "Hudson" },
  { value: "Hugo", label: "Hugo" },
  { value: "IBM CICS", label: "IBM CICS" },
  { value: "IBM Cognos Analytics", label: "IBM Cognos Analytics" },
  { value: "IBM Db2", label: "IBM Db2" },
  { value: "IBM InfoSphere Platform", label: "IBM InfoSphere Platform" },
  { value: "IBM Lotus Notes", label: "IBM Lotus Notes" },
  { value: "IBM Mainframe", label: "IBM Mainframe" },
  { value: "IBM SPSS Statistics", label: "IBM SPSS Statistics" },
  { value: "IBM System i", label: "IBM System i" },
  { value: "IBM Tivoli", label: "IBM Tivoli" },
  { value: "IBM Watson", label: "IBM Watson" },
  { value: "IBM WebSphere", label: "IBM WebSphere" },
  {
    value: "IBM WebSphere Application Server",
    label: "IBM WebSphere Application Server",
  },
  { value: "iCIMS", label: "iCIMS" },
  { value: "IIS", label: "IIS" },
  { value: "Incapsula", label: "Incapsula" },
  { value: "Infoblox", label: "Infoblox" },
  { value: "Informatica", label: "Informatica" },
  { value: "Informatica PowerCenter", label: "Informatica PowerCenter" },
  { value: "Infusionsoft", label: "Infusionsoft" },
  {
    value: "Intel (Unspecified Product)",
    label: "Intel (Unspecified Product)",
  },
  { value: "IntelliJ", label: "IntelliJ" },
  { value: "Intershop", label: "Intershop" },
  { value: "InVision", label: "InVision" },
  { value: "Iron Mountain", label: "Iron Mountain" },
  {
    value: "Ivanti (Unspecified Product)",
    label: "Ivanti (Unspecified Product)",
  },
  { value: "J2EE", label: "J2EE" },
  { value: "Java", label: "Java" },
  { value: "JavaScript", label: "JavaScript" },
  { value: "JD Edwards", label: "JD Edwards" },
  { value: "JDA", label: "JDA" },
  { value: "Jekyll", label: "Jekyll" },
  { value: "Jenkins", label: "Jenkins" },
  { value: "JetBrains", label: "JetBrains" },
  { value: "Jimdo", label: "Jimdo" },
  { value: "Joomla!", label: "Joomla!" },
  { value: "JotForm", label: "JotForm" },
  { value: "jQuery", label: "jQuery" },
  { value: "Judge Me", label: "Judge Me" },
  {
    value: "Juniper Networks (Unspecified Product)",
    label: "Juniper Networks (Unspecified Product)",
  },
  { value: "Juniper Networks Junos", label: "Juniper Networks Junos" },
  { value: "JW Player", label: "JW Player" },
  { value: "K2", label: "K2" },
  { value: "Kentico Xperience", label: "Kentico Xperience" },
  { value: "Keras", label: "Keras" },
  { value: "Kibana", label: "Kibana" },
  { value: "KISSmetrics", label: "KISSmetrics" },
  { value: "Klarna", label: "Klarna" },
  { value: "Klaviyo", label: "Klaviyo" },
  {
    value: "Kofax (Unspecified Product)",
    label: "Kofax (Unspecified Product)",
  },
  {
    value: "Kronos (Unspecified Product)",
    label: "Kronos (Unspecified Product)",
  },
  { value: "Kubernetes", label: "Kubernetes" },
  { value: "KVM", label: "KVM" },
  { value: "LabVIEW", label: "LabVIEW" },
  { value: "Lawson Software", label: "Lawson Software" },
  { value: "Lead Fusion", label: "Lead Fusion" },
  { value: "LeaseWeb", label: "LeaseWeb" },
  { value: "lemlist", label: "lemlist" },
  {
    value: "Lenovo (Unspecified Product)",
    label: "Lenovo (Unspecified Product)",
  },
  { value: "LexisNexis", label: "LexisNexis" },
  { value: "Lightbox", label: "Lightbox" },
  { value: "LimeSpot", label: "LimeSpot" },
  { value: "Line.me", label: "Line.me" },
  { value: "LinkedIn Insights", label: "LinkedIn Insights" },
  {
    value: "LinkedIn Marketing Solutions",
    label: "LinkedIn Marketing Solutions",
  },
  { value: "LinkedIn Recruiter", label: "LinkedIn Recruiter" },
  { value: "Linux", label: "Linux" },
  { value: "LiveChat", label: "LiveChat" },
  {
    value: "LivePerson (Unspecified Product)",
    label: "LivePerson (Unspecified Product)",
  },
  { value: "Mac OS", label: "Mac OS" },
  { value: "Maestro", label: "Maestro" },
  { value: "Magento", label: "Magento" },
  {
    value: "Magento (Unspecified Product)",
    label: "Magento (Unspecified Product)",
  },
  { value: "Magento Enterprise", label: "Magento Enterprise" },
  { value: "MailChimp", label: "MailChimp" },
  { value: "MailChimp Mandrill", label: "MailChimp Mandrill" },
  { value: "MailerLite", label: "MailerLite" },
  { value: "Marketo", label: "Marketo" },
  { value: "Mastercam", label: "Mastercam" },
  { value: "MasterCard", label: "MasterCard" },
  { value: "MasterPass", label: "MasterPass" },
  { value: "MATLAB", label: "MATLAB" },
  { value: "Matomo", label: "Matomo" },
  { value: "matplotlib", label: "matplotlib" },
  {
    value: "McAfee (Unspecified Product)",
    label: "McAfee (Unspecified Product)",
  },
  { value: "MediaMath", label: "MediaMath" },
  { value: "Meiqia", label: "Meiqia" },
  { value: "Meraki", label: "Meraki" },
  { value: "Mesosphere", label: "Mesosphere" },
  {
    value: "Micro Focus (Unspecified Product)",
    label: "Micro Focus (Unspecified Product)",
  },
  {
    value: "Micro Focus Application Lifecycle Management",
    label: "Micro Focus Application Lifecycle Management",
  },
  { value: "Micro Focus LoadRunner", label: "Micro Focus LoadRunner" },
  {
    value: "Micro Focus Quality Center Enterprise (QC)",
    label: "Micro Focus Quality Center Enterprise (QC)",
  },
  { value: "Micro Focus UFT", label: "Micro Focus UFT" },
  {
    value: "Micro Focus Unified Functional Testing",
    label: "Micro Focus Unified Functional Testing",
  },
  { value: "Microsoft Access", label: "Microsoft Access" },
  { value: "Microsoft Active Directory", label: "Microsoft Active Directory" },
  {
    value: "Microsoft Active Directory Federation Services",
    label: "Microsoft Active Directory Federation Services",
  },
  { value: "Microsoft Azure", label: "Microsoft Azure" },
  {
    value: "Microsoft Azure DevOps Server",
    label: "Microsoft Azure DevOps Server",
  },
  { value: "Microsoft Bing", label: "Microsoft Bing" },
  { value: "Microsoft Bitlocker", label: "Microsoft Bitlocker" },
  { value: "Microsoft Clarity", label: "Microsoft Clarity" },
  { value: "Microsoft Dynamics", label: "Microsoft Dynamics" },
  { value: "Microsoft Exchange 2013", label: "Microsoft Exchange 2013" },
  { value: "Microsoft Exchange Server", label: "Microsoft Exchange Server" },
  {
    value: "Microsoft Exchange Server 2010",
    label: "Microsoft Exchange Server 2010",
  },
  { value: "Microsoft Hyper-V Server", label: "Microsoft Hyper-V Server" },
  { value: "Microsoft IIS", label: "Microsoft IIS" },
  { value: "Microsoft Office", label: "Microsoft Office" },
  { value: "Microsoft Office 365", label: "Microsoft Office 365" },
  { value: "Microsoft OneDrive", label: "Microsoft OneDrive" },
  { value: "Microsoft OneNote", label: "Microsoft OneNote" },
  { value: "Microsoft Outlook", label: "Microsoft Outlook" },
  { value: "Microsoft PowerPoint", label: "Microsoft PowerPoint" },
  { value: "Microsoft Project", label: "Microsoft Project" },
  { value: "Microsoft SharePoint", label: "Microsoft SharePoint" },
  {
    value: "Microsoft SharePoint Online",
    label: "Microsoft SharePoint Online",
  },
  { value: "Microsoft Silverlight", label: "Microsoft Silverlight" },
  {
    value: "Microsoft Skype for Business",
    label: "Microsoft Skype for Business",
  },
  { value: "Microsoft SQL Server", label: "Microsoft SQL Server" },
  { value: "Microsoft SQL Server 2005", label: "Microsoft SQL Server 2005" },
  { value: "Microsoft SQL Server 2008", label: "Microsoft SQL Server 2008" },
  { value: "Microsoft SQL Server 2012", label: "Microsoft SQL Server 2012" },
  { value: "Microsoft SQL Server 2014", label: "Microsoft SQL Server 2014" },
  {
    value: "Microsoft SQL Server Analysis Services",
    label: "Microsoft SQL Server Analysis Services",
  },
  {
    value: "Microsoft SQL Server Integration Services",
    label: "Microsoft SQL Server Integration Services",
  },
  {
    value: "Microsoft SQL Server Management Studio",
    label: "Microsoft SQL Server Management Studio",
  },
  {
    value: "Microsoft SQL Server Reporting Services",
    label: "Microsoft SQL Server Reporting Services",
  },
  { value: "Microsoft System Center", label: "Microsoft System Center" },
  {
    value: "Microsoft System Center Configuration Manager",
    label: "Microsoft System Center Configuration Manager",
  },
  {
    value: "Microsoft System Center OpsMgr",
    label: "Microsoft System Center OpsMgr",
  },
  { value: "Microsoft Visio", label: "Microsoft Visio" },
  { value: "Microsoft Visual Basic", label: "Microsoft Visual Basic" },
  { value: "Microsoft Visual Studio", label: "Microsoft Visual Studio" },
  { value: "Microsoft Windows 7", label: "Microsoft Windows 7" },
  { value: "Microsoft Yammer", label: "Microsoft Yammer" },
  { value: "Microsoft.NET", label: "Microsoft.NET" },
  { value: "MicroStrategy", label: "MicroStrategy" },
  {
    value: "Mitel (Unspecified Product)",
    label: "Mitel (Unspecified Product)",
  },
  { value: "Miva Merchant", label: "Miva Merchant" },
  { value: "Mixpanel", label: "Mixpanel" },
  { value: "MobileIron", label: "MobileIron" },
  { value: "Modernizr", label: "Modernizr" },
  { value: "MongoDB", label: "MongoDB" },
  { value: "Moosend", label: "Moosend" },
  { value: "Mulesoft", label: "Mulesoft" },
  { value: "MySQL", label: "MySQL" },
  { value: "Nagios", label: "Nagios" },
  { value: "National Instruments", label: "National Instruments" },
  {
    value: "NetApp (Unspecified Product)",
    label: "NetApp (Unspecified Product)",
  },
  { value: "NetApp Storage Systems", label: "NetApp Storage Systems" },
  { value: "Netezza", label: "Netezza" },
  { value: "NetSuite", label: "NetSuite" },
  { value: "NetSuite eCommerce", label: "NetSuite eCommerce" },
  { value: "Network Solutions DNS", label: "Network Solutions DNS" },
  { value: "Neustar", label: "Neustar" },
  { value: "New Relic", label: "New Relic" },
  { value: "Nextopia", label: "Nextopia" },
  { value: "nginx", label: "nginx" },
  { value: "Node.js", label: "Node.js" },
  { value: "nopCommerce", label: "nopCommerce" },
  { value: "Nortel", label: "Nortel" },
  { value: "Nosto", label: "Nosto" },
  { value: "nsCommerceSpace", label: "nsCommerceSpace" },
  { value: "NumPy", label: "NumPy" },
  { value: "October CMS", label: "October CMS" },
  {
    value: "Omniture Adobe Test and Target",
    label: "Omniture Adobe Test and Target",
  },
  { value: "Omniture SiteCatalyst", label: "Omniture SiteCatalyst" },
  { value: "ONE by AOL", label: "ONE by AOL" },
  { value: "OpenCart", label: "OpenCart" },
  { value: "OpenID", label: "OpenID" },
  { value: "OpenSSL", label: "OpenSSL" },
  { value: "OpenStack", label: "OpenStack" },
  {
    value: "OpenText (Unspecified Product)",
    label: "OpenText (Unspecified Product)",
  },
  { value: "Optimizely", label: "Optimizely" },
  { value: "OptinMonster", label: "OptinMonster" },
  { value: "Oracle 10g", label: "Oracle 10g" },
  {
    value: "Oracle 11g Enterprise Edition",
    label: "Oracle 11g Enterprise Edition",
  },
  { value: "Oracle 12c", label: "Oracle 12c" },
  { value: "Oracle Cloud", label: "Oracle Cloud" },
  { value: "Oracle Commerce", label: "Oracle Commerce" },
  {
    value: "Oracle Data Integrator Enterprise Edition",
    label: "Oracle Data Integrator Enterprise Edition",
  },
  { value: "Oracle Database", label: "Oracle Database" },
  { value: "Oracle E-Business", label: "Oracle E-Business" },
  { value: "Oracle Enterprise Manager", label: "Oracle Enterprise Manager" },
  { value: "Oracle ERP", label: "Oracle ERP" },
  { value: "Oracle Essbase", label: "Oracle Essbase" },
  { value: "Oracle Forms", label: "Oracle Forms" },
  { value: "Oracle Fusion", label: "Oracle Fusion" },
  { value: "Oracle Fusion Middleware", label: "Oracle Fusion Middleware" },
  { value: "Oracle Hyperion Planning", label: "Oracle Hyperion Planning" },
  {
    value: "Oracle Real Application Clusters",
    label: "Oracle Real Application Clusters",
  },
  { value: "Oracle Recovery Manager", label: "Oracle Recovery Manager" },
  { value: "Oracle WebLogic", label: "Oracle WebLogic" },
  { value: "osCommerce", label: "osCommerce" },
  { value: "OWL Carousel", label: "OWL Carousel" },
  { value: "OXID EShop", label: "OXID EShop" },
  { value: "Palo Alto Networks", label: "Palo Alto Networks" },
  { value: "pandas", label: "pandas" },
  { value: "Parallels", label: "Parallels" },
  { value: "Parallels Plesk", label: "Parallels Plesk" },
  { value: "Pardot", label: "Pardot" },
  { value: "Pardot Mail", label: "Pardot Mail" },
  { value: "PayPal", label: "PayPal" },
  { value: "PayPal Button", label: "PayPal Button" },
  { value: "PayPal BuyNow Button", label: "PayPal BuyNow Button" },
  { value: "PayPal Cart Button", label: "PayPal Cart Button" },
  { value: "PayPal Donate Button", label: "PayPal Donate Button" },
  { value: "PayPal Express Checkout", label: "PayPal Express Checkout" },
  { value: "PayPal Form", label: "PayPal Form" },
  { value: "PayPal Marketing Solutions", label: "PayPal Marketing Solutions" },
  { value: "Pentaho", label: "Pentaho" },
  { value: "PeopleSoft", label: "PeopleSoft" },
  { value: "Perfect Audience", label: "Perfect Audience" },
  { value: "Perfex", label: "Perfex" },
  { value: "Perforce", label: "Perforce" },
  { value: "Perl", label: "Perl" },
  { value: "PersonaClick", label: "PersonaClick" },
  { value: "PHP", label: "PHP" },
  { value: "Pinterest", label: "Pinterest" },
  { value: "Pipedrive", label: "Pipedrive" },
  { value: "Pivotal Cloud Foundry", label: "Pivotal Cloud Foundry" },
  { value: "Pivotal RabbitMQ", label: "Pivotal RabbitMQ" },
  { value: "Pivotal Software", label: "Pivotal Software" },
  { value: "PL/SQL", label: "PL/SQL" },
  {
    value: "Polycom (Unspecified Product)",
    label: "Polycom (Unspecified Product)",
  },
  { value: "PostgreSQL", label: "PostgreSQL" },
  { value: "PrestaShop", label: "PrestaShop" },
  {
    value: "Primavera Enterprise Project Portfolio Management",
    label: "Primavera Enterprise Project Portfolio Management",
  },
  { value: "Progress Sitefinity", label: "Progress Sitefinity" },
  { value: "Progress Software", label: "Progress Software" },
  { value: "Proofpoint", label: "Proofpoint" },
  { value: "Prototype", label: "Prototype" },
  { value: "PTC Creo", label: "PTC Creo" },
  { value: "PTC Mathcad", label: "PTC Mathcad" },
  { value: "PubMatic", label: "PubMatic" },
  { value: "Puppet Enterprise", label: "Puppet Enterprise" },
  { value: "Python", label: "Python" },
  { value: "QlikView", label: "QlikView" },
  { value: "Qualtrics", label: "Qualtrics" },
  { value: "QualysGuard", label: "QualysGuard" },
  {
    value: "Quantcast (Unspecified Product)",
    label: "Quantcast (Unspecified Product)",
  },
  { value: "Quark", label: "Quark" },
  {
    value: "Quest Software (Unspecified Product)",
    label: "Quest Software (Unspecified Product)",
  },
  { value: "QuickBooks", label: "QuickBooks" },
  { value: "R Project", label: "R Project" },
  { value: "Rackspace", label: "Rackspace" },
  { value: "Rackspace Hosting", label: "Rackspace Hosting" },
  { value: "Rapid7", label: "Rapid7" },
  { value: "Razorpay", label: "Razorpay" },
  { value: "ReachLocal", label: "ReachLocal" },
  { value: "ReactJS", label: "ReactJS" },
  { value: "Rebuy", label: "Rebuy" },
  { value: "reCAPTCHA", label: "reCAPTCHA" },
  {
    value: "Red Hat (Unspecified Product)",
    label: "Red Hat (Unspecified Product)",
  },
  { value: "Red Hat OpenShift", label: "Red Hat OpenShift" },
  { value: "Redis", label: "Redis" },
  { value: "Redtail Technology", label: "Redtail Technology" },
  { value: "RequireJS", label: "RequireJS" },
  { value: "Retailer Web Services", label: "Retailer Web Services" },
  { value: "Rhinoceros 3D", label: "Rhinoceros 3D" },
  {
    value: "Riverbed Technology (Unspecified Product)",
    label: "Riverbed Technology (Unspecified Product)",
  },
  { value: "Rocket Chat", label: "Rocket Chat" },
  {
    value: "Rockwell Automation (Unspecified Product)",
    label: "Rockwell Automation (Unspecified Product)",
  },
  { value: "RSLogix", label: "RSLogix" },
  {
    value: "Rubicon Project (Unspecified Product)",
    label: "Rubicon Project (Unspecified Product)",
  },
  { value: "Ruby on Rails", label: "Ruby on Rails" },
  { value: "Salesforce", label: "Salesforce" },
  { value: "Salesforce Commerce Cloud", label: "Salesforce Commerce Cloud" },
  { value: "Salesforce CRM", label: "Salesforce CRM" },
  { value: "Salesforce Email Studio", label: "Salesforce Email Studio" },
  { value: "Salesforce Marketing Cloud", label: "Salesforce Marketing Cloud" },
  {
    value: "Salesforce.com (Unspecified Product)",
    label: "Salesforce.com (Unspecified Product)",
  },
  { value: "Salesforce.com Force.com", label: "Salesforce.com Force.com" },
  { value: "Salesforce.com Heroku", label: "Salesforce.com Heroku" },
  {
    value: "Salesforce.com Service Cloud",
    label: "Salesforce.com Service Cloud",
  },
  { value: "Salla", label: "Salla" },
  { value: "Sana Commerce", label: "Sana Commerce" },
  { value: "SAP BusinessObjects BI", label: "SAP BusinessObjects BI" },
  { value: "SAP Commerce Cloud", label: "SAP Commerce Cloud" },
  { value: "SAP Controlling (CO)", label: "SAP Controlling (CO)" },
  { value: "SAP Crystal Reports", label: "SAP Crystal Reports" },
  { value: "SAP ERP", label: "SAP ERP" },
  {
    value: "SAP ERP Central Component (ECC)",
    label: "SAP ERP Central Component (ECC)",
  },
  { value: "SAP HANA", label: "SAP HANA" },
  { value: "SAP Materials Management", label: "SAP Materials Management" },
  { value: "SAP Procurement", label: "SAP Procurement" },
  { value: "SAP R/3", label: "SAP R/3" },
  { value: "SAP Sales", label: "SAP Sales" },
  {
    value: "SAP Supply Chain Management",
    label: "SAP Supply Chain Management",
  },
  { value: "Sape", label: "Sape" },
  { value: "SAS Base", label: "SAS Base" },
  { value: "ScarabResearch", label: "ScarabResearch" },
  { value: "scikit-learn", label: "scikit-learn" },
  { value: "SciPy", label: "SciPy" },
  { value: "Second Phase", label: "Second Phase" },
  { value: "Selenium", label: "Selenium" },
  { value: "Seliton", label: "Seliton" },
  { value: "Sender", label: "Sender" },
  { value: "SendGrid", label: "SendGrid" },
  { value: "SendinBlue", label: "SendinBlue" },
  { value: "ServiceNow", label: "ServiceNow" },
  {
    value: "ServiceNow Change Management",
    label: "ServiceNow Change Management",
  },
  { value: "SessionCam", label: "SessionCam" },
  { value: "Shareaholic", label: "Shareaholic" },
  { value: "ShareThis", label: "ShareThis" },
  { value: "Shopify", label: "Shopify" },
  { value: "Shopify Account", label: "Shopify Account" },
  { value: "Shopify Conversions", label: "Shopify Conversions" },
  { value: "Shopify Custom Theme", label: "Shopify Custom Theme" },
  { value: "Shopify Dawn Theme", label: "Shopify Dawn Theme" },
  { value: "Shopify Gift Cards", label: "Shopify Gift Cards" },
  { value: "Shopify Inbox", label: "Shopify Inbox" },
  { value: "Shopify Plus", label: "Shopify Plus" },
  { value: "Shopify US Dollar", label: "Shopify US Dollar" },
  { value: "Shopware", label: "Shopware" },
  { value: "Simple Calendar", label: "Simple Calendar" },
  { value: "Simulink", label: "Simulink" },
  { value: "Sitecore", label: "Sitecore" },
  { value: "Sitecore CMS", label: "Sitecore CMS" },
  { value: "Siteimprove", label: "Siteimprove" },
  { value: "SiteSpect", label: "SiteSpect" },
  { value: "Sizmek", label: "Sizmek" },
  { value: "Skype", label: "Skype" },
  { value: "SmartHint", label: "SmartHint" },
  { value: "Smartsheet", label: "Smartsheet" },
  { value: "SMTP.com", label: "SMTP.com" },
  { value: "Snowplow", label: "Snowplow" },
  { value: "SocketLabs", label: "SocketLabs" },
  { value: "Solaris", label: "Solaris" },
  {
    value: "SolarWinds (Unspecified Product)",
    label: "SolarWinds (Unspecified Product)",
  },
  { value: "SonarQube", label: "SonarQube" },
  { value: "Sonatype Nexus Platform", label: "Sonatype Nexus Platform" },
  { value: "Splunk", label: "Splunk" },
  {
    value: "Sprinklr (Unspecified Product)",
    label: "Sprinklr (Unspecified Product)",
  },
  { value: "SQLite", label: "SQLite" },
  { value: "Sqreen", label: "Sqreen" },
  { value: "Squarespace", label: "Squarespace" },
  {
    value: "Squarespace Online Appointment Scheduling",
    label: "Squarespace Online Appointment Scheduling",
  },
  { value: "Squirrelcart", label: "Squirrelcart" },
  { value: "StackPath", label: "StackPath" },
  { value: "Strikingly", label: "Strikingly" },
  { value: "Stripe", label: "Stripe" },
  { value: "Stripe Checkout", label: "Stripe Checkout" },
  {
    value: "SunGard (Unspecified Product)",
    label: "SunGard (Unspecified Product)",
  },
  { value: "SurveyMonkey", label: "SurveyMonkey" },
  { value: "SUSE (Unspecified Product)", label: "SUSE (Unspecified Product)" },
  {
    value: "Symantec (Unspecified Product)",
    label: "Symantec (Unspecified Product)",
  },
  { value: "Tableau", label: "Tableau" },
  { value: "Tableau Desktop", label: "Tableau Desktop" },
  { value: "Tableau Server", label: "Tableau Server" },
  { value: "Talend", label: "Talend" },
  {
    value: "Taleo (Unspecified Product)",
    label: "Taleo (Unspecified Product)",
  },
  { value: "tawk.to", label: "tawk.to" },
  { value: "Tealium", label: "Tealium" },
  { value: "TeamCity", label: "TeamCity" },
  { value: "TechSmith Camtasia", label: "TechSmith Camtasia" },
  { value: "Telerik", label: "Telerik" },
  { value: "Tenable Nessus", label: "Tenable Nessus" },
  { value: "Tenable Network Security", label: "Tenable Network Security" },
  { value: "Tencent Cloud", label: "Tencent Cloud" },
  { value: "TensorFlow", label: "TensorFlow" },
  { value: "Teradata", label: "Teradata" },
  { value: "TestNG", label: "TestNG" },
  { value: "The Events Calendar", label: "The Events Calendar" },
  { value: "Thinkific", label: "Thinkific" },
  { value: "ThomasNet Web Traxs", label: "ThomasNet Web Traxs" },
  {
    value: "Thomson Reuters (Unspecified Product)",
    label: "Thomson Reuters (Unspecified Product)",
  },
  { value: "Thomson Reuters ONESOURCE", label: "Thomson Reuters ONESOURCE" },
  {
    value: "Tibco (Unspecified Product)",
    label: "Tibco (Unspecified Product)",
  },
  { value: "Tidio", label: "Tidio" },
  {
    value: "TikTok Conversion Tracking Pixel",
    label: "TikTok Conversion Tracking Pixel",
  },
  { value: "Tilda", label: "Tilda" },
  { value: "Transact-SQL", label: "Transact-SQL" },
  { value: "Trello", label: "Trello" },
  { value: "Trustpilot", label: "Trustpilot" },
  { value: "TrustRatings", label: "TrustRatings" },
  { value: "Twik", label: "Twik" },
  { value: "Twitter", label: "Twitter" },
  { value: "Twitter Ads", label: "Twitter Ads" },
  { value: "Twitter Bootstrap", label: "Twitter Bootstrap" },
  { value: "Twitter Cards", label: "Twitter Cards" },
  { value: "Twitter Tweet Button", label: "Twitter Tweet Button" },
  { value: "TYPO3", label: "TYPO3" },
  { value: "Ubercart", label: "Ubercart" },
  { value: "Uducat", label: "Uducat" },
  { value: "UnionPay", label: "UnionPay" },
  { value: "Unity", label: "Unity" },
  { value: "Unix", label: "Unix" },
  { value: "Varnish", label: "Varnish" },
  { value: "Veeam", label: "Veeam" },
  { value: "Vendio", label: "Vendio" },
  { value: "Venmo", label: "Venmo" },
  { value: "Verilog", label: "Verilog" },
  { value: "Verint", label: "Verint" },
  {
    value: "Verisign (Unspecified Product)",
    label: "Verisign (Unspecified Product)",
  },
  { value: "Veritas", label: "Veritas" },
  { value: "Veritas NetBackup", label: "Veritas NetBackup" },
  { value: "Vertex", label: "Vertex" },
  {
    value: "VHSIC Hardware Description Language (VHDL)",
    label: "VHSIC Hardware Description Language (VHDL)",
  },
  { value: "VideoJS", label: "VideoJS" },
  { value: "Vimeo", label: "Vimeo" },
  { value: "VirtueMart", label: "VirtueMart" },
  { value: "Visa", label: "Visa" },
  { value: "Visual Basic.NET", label: "Visual Basic.NET" },
  { value: "Visual Website Optimizer", label: "Visual Website Optimizer" },
  {
    value: "VMware (Unspecified Product)",
    label: "VMware (Unspecified Product)",
  },
  { value: "VMware AirWatch", label: "VMware AirWatch" },
  { value: "VMware ESXi", label: "VMware ESXi" },
  { value: "VMware vCenter", label: "VMware vCenter" },
  {
    value: "VMware Virtual Infrastructure",
    label: "VMware Virtual Infrastructure",
  },
  { value: "VMware vRealize", label: "VMware vRealize" },
  { value: "VMware vSphere", label: "VMware vSphere" },
  { value: "Web Shop Manager", label: "Web Shop Manager" },
  { value: "Web.com", label: "Web.com" },
  { value: "WebsiteBuilder", label: "WebsiteBuilder" },
  { value: "Webtrends", label: "Webtrends" },
  { value: "Weebly", label: "Weebly" },
  { value: "Weebly eCommerce", label: "Weebly eCommerce" },
  { value: "WildFly", label: "WildFly" },
  { value: "Windows 10", label: "Windows 10" },
  { value: "Windows 8", label: "Windows 8" },
  { value: "Windows Live Writer", label: "Windows Live Writer" },
  { value: "Windows Server", label: "Windows Server" },
  { value: "Windows Server 2003", label: "Windows Server 2003" },
  { value: "Windows Server 2008", label: "Windows Server 2008" },
  { value: "Windows Server 2012", label: "Windows Server 2012" },
  { value: "Windows Server 2016", label: "Windows Server 2016" },
  { value: "Windows XP", label: "Windows XP" },
  { value: "Wireshark", label: "Wireshark" },
  { value: "Wistia", label: "Wistia" },
  { value: "Wix", label: "Wix" },
  { value: "Wix Bookings", label: "Wix Bookings" },
  { value: "Wix Stores", label: "Wix Stores" },
  {
    value: "Wonderware (Unspecified Product)",
    label: "Wonderware (Unspecified Product)",
  },
  { value: "WooCommerce", label: "WooCommerce" },
  { value: "WooCommerce Add To Cart", label: "WooCommerce Add To Cart" },
  { value: "WooCommerce Checkout", label: "WooCommerce Checkout" },
  { value: "WordPress", label: "WordPress" },
  { value: "Workday", label: "Workday" },
  {
    value: "Workfront (Unspecified Product)",
    label: "Workfront (Unspecified Product)",
  },
  { value: "Workiva", label: "Workiva" },
  { value: "WPForms", label: "WPForms" },
  { value: "X-Cart", label: "X-Cart" },
  { value: "Xamarin", label: "Xamarin" },
  {
    value: "Xerox (Unspecified Product)",
    label: "Xerox (Unspecified Product)",
  },
  { value: "XPath", label: "XPath" },
  { value: "Yahoo Store", label: "Yahoo Store" },
  { value: "Yandex Metrika", label: "Yandex Metrika" },
  { value: "Yoast", label: "Yoast" },
  { value: "Yoast SEO", label: "Yoast SEO" },
  { value: "YouCan", label: "YouCan" },
  { value: "YouTube", label: "YouTube" },
  { value: "Zabbix", label: "Zabbix" },
  { value: "Zen Cart", label: "Zen Cart" },
  { value: "Zendesk", label: "Zendesk" },
  { value: "Zendesk Embeddables", label: "Zendesk Embeddables" },
  { value: "Zoho CRM", label: "Zoho CRM" },
  { value: "Zoom Video Conferencing", label: "Zoom Video Conferencing" },
  { value: "Zopim", label: "Zopim" },
];

const optionsAdvancedTechnology = [
  // { value: "eCommerce", label: "eCommerce" },
  // { value: "Generative AI", label: "Generative AI" },
  // { value: "AI", label: "AI" },
  // { value: "PLG", label: "PLG" },
  { value: "ai_first", label: "AI First" },
  { value: "certificate", label: "Certificates" },
  { value: "community", label: "Community" },
  { value: "demo", label: "Demo" },
  { value: "ecommerce", label: "ECommerce" },
  { value: "event", label: "Event" },
  { value: "free_plan", label: "Free Plan" },
  { value: "free_trial", label: "Free Trial" },
  { value: "generative_ai", label: "Generative AI" },
  { value: "job_opening_admin", label: "Job Opening Admin" },
  { value: "job_opening_analytics", label: "Job Opening Analytics" },
  { value: "job_opening_engg", label: "Job Opening Engg" },
  { value: "job_opening_it", label: "Job Opening It" },
  { value: "job_opening_marketing", label: "Job Opening Marketing" },
  { value: "job_opening_sales", label: "Job Opening Sales" },
  { value: "job_page", label: "Job Page" },
  { value: "newsletter", label: "Newsletter" },
  { value: "offer", label: "Offer" },
  { value: "partner", label: "Partner" },
  { value: "plg", label: "Plg" },
  { value: "pricing", label: "Pricing" },
  { value: "product_tour", label: "Product Tour" },
  { value: "video_content", label: "Video Content" },
  { value: "webinar", label: "Webinar" },
];

const chooseList = [
  { value: "List 1", label: "List 1" },
  { value: "List 2", label: "List 2" },
  { value: "List 3", label: "List 3" },
];

const mapCompanyName = [
  { value: "whoozbuying", label: "whoozbuying" },
  { value: "iCustomer", label: "iCustomer" },
];

const mapURL = [
  { value: "whoozbuying.com", label: "whoozbuying.com" },
  { value: "iCustomer.ai", label: "iCustomer.ai" },
];

const syncMode = [
  { value: "Overwrite", label: "Overwrite" },
  { value: "Erase", label: "Erase" },
  { value: "Lose", label: "Lose" },
];

const syncFrequency = [
  { value: "Manual", label: "Manual" },
  { value: "Autoloading", label: "Autoloading" },
  { value: "Semiautomatic", label: "Semiautomatic" },
];

const mapValue = [
  { value: "", label: "wb_account_id" },
  { value: "", label: "account_sfdc_id" },
  { value: "", label: "account_sfdc_name" },
  { value: "", label: "account_name" },
  { value: "", label: "account_url" },
  { value: "", label: "account_address_street" },
  { value: "", label: "account_address_city" },
  { value: "", label: "account_address_state" },
  { value: "", label: "account_address_zip_code" },
  { value: "", label: "account_sfdc_country_name" },
  { value: "", label: "account_country_name" },
  { value: "", label: "account_continent_name" },
  { value: "", label: "account_country_code" },
  { value: "", label: "account_continent_code" },
  { value: "", label: "account_industry" },
  { value: "", label: "account_subindustry" },
  { value: "", label: "account_gics_code" },
  { value: "", label: "account_employees" },
  { value: "", label: "account_size" },
  { value: "", label: "account_linkedin_id" },
  { value: "", label: "account_phone" },
  { value: "", label: "account_revenue" },
  { value: "", label: "wb_account_fit_score" },
  { value: "", label: "wb_contact_fit_score" },
  { value: "", label: "account_feedback" },
  { value: "", label: "account_feedback_reason" },
  { value: "", label: "contact_feedback" },
  { value: "", label: "DUNS_NUMBER" },
  { value: "", label: "PARENT_DUNS" },
  { value: "", label: "SIC_CODE" },
  { value: "", label: "NAICS_CODE" },
  { value: "", label: "ULTIMAPARENT" },
  { value: "", label: "PARENT" },
  { value: "", label: "Industry" },
  { value: "", label: "Industry_Keywords" },
  { value: "", label: "Generic_email" },
  { value: "", label: "IS_E_Commerce" },
  { value: "", label: "Is_Community_event_press release" },
  { value: "", label: "Is_Certification_Training" },
  { value: "", label: "Linkedin_followers" },
  { value: "", label: "instagram" },
  { value: "", label: "instagram_followers" },
  { value: "", label: "facebook" },
  { value: "", label: "Facebook_followers" },
  { value: "", label: "twitter" },
  { value: "", label: "Is_Demo_Trial_Offer" },
  { value: "", label: "is_pricing" },
  { value: "", label: "abm_code" },
  { value: "", label: "global_du_it" },
  { value: "", label: "regional_du_it" },
  { value: "", label: "country_du_itmarketing" },
  { value: "", label: "global_du_marketing" },
  { value: "", label: "regional_du_marketing" },
  { value: "", label: "country_du_marketing" },
  { value: "", label: "global_du_sales" },
  { value: "", label: "regional_du_sales" },
  { value: "", label: "country_du_sales" },
  { value: "", label: "global_du_engg" },
  { value: "", label: "regional_du_engg" },
  { value: "", label: "country_du_engg" },
  { value: "", label: "global_du_finance" },
  { value: "", label: "regional_du_finance" },
  { value: "", label: "country_du_finance" },
  { value: "", label: "global_du_admin" },
  { value: "", label: "regional_du_admin" },
  { value: "", label: "country_du_admin" },
  { value: "", label: "global_du_analytics" },
  { value: "", label: "regional_du_analytics" },
  { value: "", label: "country_du_analytics" },
  { value: "", label: "company_types" },
  { value: "", label: "intent" },
  { value: "", label: "FIT_Score_of_Company" },
  { value: "", label: "FIT_Score_of_Contact" },
  { value: "", label: "created_at" },
  { value: "", label: "updated_at" },
];

const colValues = [
  { value: "ic_accountid", label: "Account ID" },
  { value: "account_name", label: "Account Name" },
  { value: "account_url", label: "Account URL" },
  { value: "account_addressstreet", label: "Street Address" },
  { value: "account_addresscity", label: "City" },
  { value: "account_addressstate", label: "State" },
  { value: "account_addresszip", label: "ZIP Code" },
  { value: "account_country", label: "Country" },
  { value: "account_continent", label: "Continent" },
  { value: "account_countrycode", label: "Country Code" },
  { value: "account_continentcode", label: "Continent Code" },
  { value: "account_industry", label: "Industry" },
  { value: "account_subindustry", label: "Subindustry" },
  { value: "account_gicscode", label: "GICS Code" },
  { value: "account_size", label: "Company Size" },
  { value: "account_phone", label: "Phone Number" },
  { value: "duns_number", label: "DUNS Number" },
  { value: "parent_duns", label: "Parent DUNS Number" },
  { value: "sic_code", label: "SIC Code" },
  { value: "naics_code", label: "NAICS Code" },
  { value: "abm_code", label: "ABM Code" },
  { value: "account_revenue", label: "Revenue" },
  { value: "account_employees", label: "Number of Employees" },
  { value: "company_type", label: "Company Type" },
  { value: "technographic", label: "Technographic" },
  { value: "web_traffic", label: "Web Traffic" },
  { value: "parent_accountid", label: "Parent Account ID" },
  { value: "ultimate_parent", label: "Ultimate Parent" },
  { value: "location_id", label: "Location ID" },
  { value: "location_tag", label: "Location Tag" },
  { value: "account_linkedin", label: "LinkedIn Profile" },
  { value: "account_linkedinfollowers", label: "LinkedIn Followers" },
  { value: "account_twitter", label: "Twitter Profile" },
  { value: "account_twitterfollowers", label: "Twitter Followers" },
  { value: "account_fb", label: "Facebook Profile" },
  { value: "account_fbfollowers", label: "Facebook Followers" },
  { value: "account_insta", label: "Instagram Profile" },
  { value: "account_instafollowers", label: "Instagram Followers" },
  { value: "global_duit", label: "Global DUIT" },
  { value: "regional_duit", label: "Regional DUIT" },
  { value: "global_dumarketing", label: "Global DU Marketing" },
  { value: "regional_dumarketing", label: "Regional DU Marketing" },
  { value: "country_dumarketing", label: "Country DU Marketing" },
  { value: "global_dusales", label: "Global DU Sales" },
  { value: "regional_dusales", label: "Regional DU Sales" },
  { value: "country_dusales", label: "Country DU Sales" },
  { value: "global_duengg", label: "Global DU Engineering" },
  { value: "regional_duengg", label: "Regional DU Engineering" },
  { value: "country_duengg", label: "Country DU Engineering" },
  { value: "global_dufinance", label: "Global DU Finance" },
  { value: "regional_dufinance", label: "Regional DU Finance" },
  { value: "country_dufinance", label: "Country DU Finance" },
  { value: "global_duadmin", label: "Global DU Admin" },
  { value: "regional_duadmin", label: "Regional DU Admin" },
  { value: "country_duadmin", label: "Country DU Admin" },
  { value: "global_duanalytics", label: "Global DU Analytics" },
  { value: "regional_duanalytics", label: "Regional DU Analytics" },
  { value: "country_duanalytics", label: "Country DU Analytics" },
  { value: "account_desc", label: "Account Description" },
];

const fitScore = [];

for (let i = 1; i <= 100; i++) {
  fitScore.push({ value: i, label: i });
}

const jobLevel = [
  { value: "C-level / CXO", label: "C-level / CXO" },
  { value: "Vice President", label: "Vice President" },
  { value: "Director", label: "Director" },
  { value: "Manager", label: "Manager" },
  {
    value: "Individual Contributor / Staff",
    label: "Individual Contributor / Staff",
  },
  { value: "Other", label: "Other" },
];

const planOptions = [
  // { value: 'free', label: 'Free' },
  { value: "basic", label: "Basic" },
  { value: "enterprise", label: "Enterprise" },
  // { value: 'standard', label: 'Standard' },
  // { value: 'premium', label: 'Premium' },
];

const ptypeOptions = [
  { value: "User", label: "User" },
  { value: "Buyer", label: "Buyer" },
];

const enrichOptions = [
  { value: "enrichlist", label: "Enrich ICP List" },
  { value: "newnet", label: "Expand your ICP with net new" },
];

const leadFields = [
  "Lead ID",
  "First Name",
  "Last Name",
  "Salutation",
  "Title",
  "Company",
  "Email",
  "Phone",
  "Mobile Phone",
  "Website",
  "Lead Source",
  "Status",
  "Industry",
  "Annual Revenue",
  "Number of Employees",
  "Rating",
  "Street Address",
  "City",
  "State/Province",
  "ZIP/Postal Code",
  "Country",
  "Description",
  "Lead Owner",
  "Lead Created Date",
  "Lead Converted Date",
  "Converted Account",
  "Converted Contact",
  "Converted Opportunity",
  "Do Not Call",
  "Do Not Email",
  "Tags",
];

const leadOptions = leadFields
  .sort()
  .map((lead) => ({ value: lead, label: lead }));

const acFields = [
  "Account ID",
  "Account Name",
  "Account Owner",
  "Account Number",
  "Industry",
  "Annual Revenue",
  "Billing Address",
  "Shipping Address",
  "Phone",
  "Fax",
  "Website",
  "Description",
  "Type",
  "Parent Account",
  "Rating",
  "Number of Employees",
  "Ticker Symbol",
  "Ownership",
  "SIC Code",
  "Billing Contact",
  "Shipping Contact",
  "Last Activity Date",
  "Last Modified Date",
  "Created Date",
  "Tags",
  "Contact ID",
  "First Name",
  "Last Name",
  "Salutation",
  "Title",
  "Email",
  "Phone",
  "Mobile Phone",
  "Home Phone",
  "Other Phone",
  "Fax",
  "Mailing Address",
  "Other Address",
  "Department",
  "Account Name",
  "Lead Source",
  "Birthdate",
  "Assistant Name",
  "Assistant Phone",
  "Reports To",
  "Email Opt-Out",
  "Do Not Call",
  "Description",
  "Last Activity Date",
  "Last Modified Date",
  "Created Date",
  "Tags",
];

const uniqueAcFields = [...new Set(acFields.sort())];

const uniqueAcOptions = new Set(
  Array.from(uniqueAcFields).map((acField) => ({
    value: acField,
    label: acField,
  }))
);

const filterDropdown = [
  "Industry",
  "Employee Range",
  "Geo",
  "Revenue Range",
  "Technographics",
  "Signals",
];

const threads = [
  {
    prompt:
      "What are key attributes of different audience segments for true wireless earphones in North America?",
    btnText: ["Audience"],
  },
  {
    prompt: "Give me the total revenue generated by each SKU over last year?",
    btnText: ["Reports & Analytics"],
  },
  {
    prompt: "Analyze deal cycle according to each SKU",
    btnText: ["Reports & Analytics"],
  },
  {
    prompt:
      "Create a segment of existing customers and anonymize PII information",
    btnText: ["DataOps"],
  },
  {
    prompt:
      "Give me list of keywords for ad campaign targeted towards budget conscious consumers looking for TWS",
    btnText: ["Audience", "Marketing"],
  },
  {
    prompt:
      "Based on industry trends, which channel is most effective for my next campaign for TWS, targeted towards fitness enthusiasts in North America?",
    btnText: ["Marketing", "Market Intelligence"],
  },
];

const collection = [
  {
    txt: "Audience",
    num: "20",
  },
  {
    txt: "Reports & Analytics",
    num: "10",
  },
  {
    txt: "Segment & List",
    num: "3",
  },
];

const ographHierarchyCsV = `
        Entity (2),Main Category (7),Sub Category 1 (17),Sub Category 2 (48),Sub Category 3 (553),Sub Category 4 (699),Sub Category 5 (194),Sub Category 6 (7),Field/Attributes (378)
Account,Technographics ,Software,Design,Virtual Tour Software,,,,360-degree views
Account,Technographics ,Software,CAD & PLM,BIM Objects Software,,,,3D modeling
Account,Technographics ,Software,IT Infrastructure,WAN Optimization Software,,,,Accelerated data transfer
Account,Technographics ,Software,Customer Service,Customer Success Software,,,,Account health monitoring
Account,Technographics ,Software,HR,Health Savings Account (HSA) Software,,,,Account management
Account,Technographics ,Software,Digital Advertising Tech,Creative Management Platforms,,,,Ad creation
Account,Technographics ,Software,Digital Advertising Tech,Display Advertising Software,,,,Ad design
Account,Technographics ,Software,Digital Advertising Tech,Publisher Ad Server Software,,,,Ad inventory management
Account,Technographics ,Software,Collaboration & Productivity,Email Verification Software,,,,Address validation
Account,Technographics ,Software,Marketplace Apps,Google Workspace Administration Software,,,,Admin tools
Account,Technographics ,Software,Analytics Tools & Software,Enterprise Search Software,,,,Advanced search capabilities
Account,Technographics ,Software,Collaboration & Productivity,Meeting Management Software,,,,Agenda setting
Account,Technographics ,Software,Customer Service,Conversational Support Software,,,,AI chatbots
Account,Technographics ,Software,IT Infrastructure,AIOps Tools,,,,AI-driven operations
Account,Technographics ,Software,Artificial Intelligence,Machine Learning Software,,,,Algorithm development
Account,Technographics ,Software,Artificial Intelligence,Data Labeling Software,,,,Annotation tools
Account,Technographics ,Software,Content Management,Markup Software,,,,Annotation tools
Account,Technographics ,Software,HR,Whistleblowing Software,,,,Anonymous reporting
Account,Technographics ,Software,Development,API Marketplaces,,,,API discovery
Account,Technographics ,Software,Content Management,Headless CMS Software,,,,API-driven content delivery
Account,Technographics ,Software,IT Management,Mobile Application Management Software,,,,App deployment
Account,Technographics ,Software,HR,Staffing Software,,,,Applicant tracking
Account,Technographics ,Software,Vertical Industry,Grant Management Software,,,,Application processing
Account,Technographics ,Software,IT Management,Application Portfolio Management Software,,,,Application tracking
Account,Technographics ,Software,Collaboration & Productivity,Business Scheduling Software,,,,Appointment booking
Account,Technographics ,Software,Vertical Industry,Spa and Salon Management Software,,,,Appointment scheduling
Account,Technographics ,Software,Vertical Industry,Public Works Software,,,,Asset management
Account,Technographics ,Software,Design,Creative Portfolio Management Software,,,,Asset organization
Account,Technographics ,Software,IT Management,Message Queue (MQ) Software,,,,Asynchronous data transmission
Account,Technographics ,Software,Digital Advertising Tech,Retargeting Software,,,,Audience retargeting
Account,Technographics ,Software,Digital Advertising Tech,Data Management Platforms (DMP),,,,Audience segmentation
Account,Technographics ,Software,Digital Advertising Tech,Digital Audio Advertising Software,,,,Audio ad placement
Account,Technographics ,Software,Collaboration & Productivity,Transcription Software,,,,Audio to text conversion
Account,Technographics ,Software,Development,Notification Infrastructure Software,,,,Automated alerts
Account,Technographics ,Software,Collaboration & Productivity,Online Appointment Scheduling Software,,,,Automated booking
Account,Technographics ,Software,Digital Advertising Tech,Demand Side Platform (DSP),,,,Automated buying
Account,Technographics ,Software,Sales Tools,Auto Dialer Software,,,,Automated calling
Account,Technographics ,Software,Content Management,Website Screenshot Software,,,,Automated captures
Account,Technographics ,Software,IT Management,Data Extraction Tools,,,,Automated data scraping
Account,Technographics ,Software,Customer Service,Appointment Reminder Software,,,,Automated notifications
Account,Technographics ,Software,Development,Release Notes Management Software,,,,Automated release logging
Account,Technographics ,Software,Customer Service,Customer Service Automation Software,,,,Automated ticketing
Account,Technographics ,Software,Artificial Intelligence,Video Translation Software,,,,Automated translation
Account,Technographics ,Software,Collaboration & Productivity,Productivity Bots Software,,,,Automation of routine tasks
Account,Technographics ,Software,Collaboration & Productivity,Noise Cancellation Software,,,,Background noise reduction
Account,Technographics ,Software,HR,Benefits Administration Software,,,,Benefits enrollment
Account,Technographics ,Software,HR,Benefits Support Software,,,,Benefits Support Software
Account,Technographics ,Software,Digital Advertising Tech,Paid Search Intelligence Software,,,,Bid optimization
Account,Technographics ,Software,Vertical Industry,Auction Software,,,,Bidding interfaces
Account,Technographics ,Software,B2B Marketplaces,On-Demand Wellness Software,,,,Booking management
Account,Technographics ,Software,Content Management,Brand Asset Management Software,,,,Brand consistency tools
Account,Technographics ,Software,Data Privacy,Data Breach Notification Software,,,,Breach detection
Account,Technographics ,Software,Collaboration & Productivity,Cloud PBX Platforms Software,,,,Call routing
Account,Technographics ,Software,Marketing Services,,,,,Campaign management
Account,Technographics ,Software,B2B Marketplaces,Merchant Marketing Software,,,,Campaign management
Account,Technographics ,Software,Supply Chain & Logistics,Shipping Software,,,,Carrier integration
Account,Technographics ,Software,Supply Chain & Logistics,Multicarrier Parcel Management Solutions Software,,,,Carrier rate comparisons
Account,Technographics ,Software,Vertical Industry,Funeral Home Software,,,,Case management
Account,Technographics ,Software,Collaboration & Productivity,Unified Workspaces Software,,,,Centralized access
Account,Technographics ,Software,Design,Diagramming Software,,,,Chart creation
Account,Technographics ,Software,Marketplace Apps,AWS Marketplace Software,,,,Cloud service extensions
Account,Technographics ,Software,Development,API Generation Software,,,,Code generation
Account,Technographics ,Software,Development,Software Development Analytics Tools,,,,Code quality tracking
Account,Technographics ,Software,Development,Repository Management Software,,,,Code storage
Account,Technographics ,Software,Marketplace Apps,Google Workspace Development Tools,,,,Coding platforms
Account,Technographics ,Software,Collaboration & Productivity,Shared Inbox Software,,,,Collaborative email management
Account,Technographics ,Software,Content Management,Online Proofing Software,,,,Collaborative reviewing
Account,Technographics ,Software,Supply Chain & Logistics,"Commodity/Energy Trading, Transaction, and Risk Management (CTRM/ETRM) Software",,,,Commodity trading
Account,Technographics ,Software,Collaboration & Productivity,Social Network Platforms,,,,Community building
Account,Technographics ,Software,Digital Advertising Tech,Digital Advertising Intelligence Software,,,,Competitor ad analysis
Account,Technographics ,Software,IT Management,Digital Governance Software,,,,Compliance tracking
Account,Technographics ,Software,HR,PEO Providers,,,,Comprehensive HR outsourcing
Account,Technographics ,Software,IT Infrastructure,Hyperconverged Infrastructure (HCI) Solutions,,,,Compute
Account,Technographics ,Software,Marketplace Apps,Procore App Marketplace Partners,,,,Construction management integrations
Account,Technographics ,Software,Marketplace Apps,Autodesk Construction Cloud Integration Partners,,,,Construction project management
Account,Technographics ,Software,Content Management,CMS Tools,,,,Content creation
Account,Technographics ,Software,Content Management,Web Content Management Software,,,,Content creation
Account,Technographics ,Software,Content Management,User-Generated Content Platforms,,,,Content curation
Account,Technographics ,Software,Content Management,Enterprise Content Management (ECM) Systems,,,,Content storage
Account,Technographics ,Software,Digital Advertising Tech,Native Advertising Software,,,,Content-driven advertising
Account,Technographics ,Software,Sales Tools,Contract Management Software,,,,Contract creation
Account,Technographics ,Software,Content Management,Digital Rights Management (DRM) Software,,,,Copyright protection
Account,Technographics ,Software,IT Management,Telecom Expense Management (TEM) Services,,,,Cost analysis
Account,Technographics ,Software,Marketplace Apps,Salesforce AppExchange Apps,,,,CRM extensions
Account,Technographics ,Software,Marketplace Apps,Google Workspace for Sales Software,,,,CRM tools
Account,Technographics ,Software,Content Management,Digital Experience Platforms (DXP),,,,Cross-channel consistency
Account,Technographics ,Software,Digital Advertising Tech,Identity Resolution Software,,,,Cross-device identification
Account,Technographics ,Software,Content Management,Online Form Builder Software,,,,Custom form creation
Account,Technographics ,Software,Hosting,Other Hosting Services Providers,,,,Custom hosting solutions
Account,Technographics ,Software,ERP,Job Shop Management Software,,,,Custom job orders
Account,Technographics ,Software,Data Privacy,Other Privacy Software,,,,Custom solutions based on specific privacy needs
Account,Technographics ,Software,Customer Service,Other Customer Service Software,,,,Custom solutions based on specific service needs
Account,Technographics ,Software,IT Infrastructure,Other IT Infrastructure Software,,,,Custom solutions for unique infrastructure needs
Account,Technographics ,Software,Collaboration & Productivity,Internal Newsletter Software,,,,Custom templates
Account,Technographics ,Software,Customer Service,Proactive Customer Retention Software,,,,Customer behavior prediction
Account,Technographics ,Software,Sales Tools,CRM Software,,,,Customer data management
Account,Technographics ,Software,Marketplace Apps,Genesys AppFoundry Marketplace,,,,Customer experience enhancements
Account,Technographics ,Software,Office Management Software,Queue Management Software,,,,Customer flow management
Account,Technographics ,Software,Customer Service,Experience Management Software,,,,Customer journey mapping
Account,Technographics ,Software,Other Services,,,,,Customizability
Account,Technographics ,Software,Development,Data Visualization Libraries Software,,,,Customizable charts
Account,Technographics ,Software,Data Privacy,Privacy Policy Generator Software,,,,Customizable legal templates
Account,Technographics ,Software,ERP,Tools for ERP Software,,,,Customizable modules
Account,Technographics ,Software,Collaboration & Productivity,Variable Data Printing (VDP) Software,,,,Customized printing solutions
Account,Technographics ,Software,Analytics Tools & Software,Analytics Platforms,,,,Data aggregation
Account,Technographics ,Software,Collaboration & Productivity,Decision-Making Software,,,,Data analysis
Account,Technographics ,Software,IT Management,Enterprise Information Archiving Software,,,,Data archiving
Account,Technographics ,Software,IT Infrastructure,Machine Learning Data Catalog Software,,,,Data cataloging
Account,Technographics ,Software,IT Infrastructure,Data Preparation Software,,,,Data cleaning
Account,Technographics ,Software,IoT Management,IoT Analytics Platforms,,,,Data collection
Account,Technographics ,Software,IT Infrastructure,Master Data Management (MDM) Tools,,,,Data consistency
Account,Technographics ,Software,Analytics Tools & Software,Insight Engines Software,,,,Data discovery
Account,Technographics ,Software,Security and Privacy Services,,,,,Data encryption
Account,Technographics ,Software,Artificial Intelligence,Synthetic Data Software,,,,Data generation
Account,Technographics ,Software,IT Infrastructure,Active Metadata Management Software,,,,Data governance
Account,Technographics ,Software,IT Management,File Analysis Software,,,,Data insight generation
Account,Technographics ,Software,IT Infrastructure,Other Cloud Integration Software,,,,Data integration
Account,Technographics ,Software,Analytics Tools & Software,Statistical Analysis Software,,,,Data modeling
Account,Technographics ,Software,Development,User Research Repositories,,,,Data organization
Account,Technographics ,Software,IT Infrastructure,DataOps Platforms,,,,Data pipeline automation
Account,Technographics ,Software,Marketing Security,,,,,Data protection
Account,Technographics ,Software,IT Management,Data as a Service (DaaS) Software,,,,Data provision over networks
Account,Technographics ,Software,IT Management,Data Governance Tools,,,,Data quality management
Account,Technographics ,Software,Data Privacy,Sensitive Data Discovery Software,,,,Data scanning
Account,Technographics ,Software,IT Infrastructure,Data Warehouse Solutions,,,,Data storage
Account,Technographics ,Software,CAD & PLM,Product Data Management (PDM) Software,,,,Data storage
Account,Technographics ,Software,Content Management,File Migration Software,,,,Data transfer
Account,Technographics ,Software,IT Infrastructure,Data Fabric Software,,,,Data unification
Account,Technographics ,Software,IT Infrastructure,Data Quality Tools,,,,Data validation
Account,Technographics ,Software,Sales Tools,Sales Analytics Software,,,,Data visualization
Account,Technographics ,Software,Content Management,Label and Artwork Management Software,,,,Design collaboration
Account,Technographics ,Software,Marketplace Apps,Google Workspace Creative Tools,,,,Design tools
Account,Technographics ,Software,Vertical Industry,Architecture Software,,,,Design tools
Account,Technographics ,Software,Vertical Industry,Landscape Design Software,,,,Design tools
Account,Technographics ,Software,IT Infrastructure,Virtual Desktop Infrastructure (VDI) Software,,,,Desktop virtualization
Account,Technographics ,Software,IT Management,Mobile Device Management (MDM) Software,,,,Device configuration
Account,Technographics ,Software,IoT Management,IoT Connectivity Management Software,,,,Device connectivity
Account,Technographics ,Software,IoT Management,IoT Development Tools,,,,Device integration
Account,Technographics ,Software,IoT Management,IoT Platforms,,,,Device integration
Account,Technographics ,Software,IT Management,Enterprise Mobility Management Software,,,,Device management
Account,Technographics ,Software,ERP,Industrial IoT Software,,,,Device management
Account,Technographics ,Software,IT Management,Unified Endpoint Management (UEM) Software,,,,Device management
Account,Technographics ,Software,IoT Management,IoT Device Management Platforms,,,,Device provisioning
Account,Technographics ,Software,Office Management Software,Business Card Scanning Software,,,,Digital card creation
Account,Technographics ,Software,Office Management Software,Virtual Mailbox Software,,,,Digital mail handling
Account,Technographics ,Software,Collaboration & Productivity,Handwritten Notes Software,,,,Digital note conversion
Account,Technographics ,Software,Sales Tools,E-Signature Software,,,,Digital signature capture
Account,Technographics ,Software,Development,E-Signature APIs Software,,,,Digital signature integration
Account,Technographics ,Software,IoT Management,Digital Twin Software,,,,Digital simulation
Account,Technographics ,Software,IT Management,IT Resilience Orchestration Automation (ITRO) Software,,,,Disaster recovery planning
Account,Technographics ,Software,IT Management,Hard Drive Partitioning Software,,,,Disk partition management
Account,Technographics ,Software,Design,Podcast Hosting Platforms,,,,Distribution services
Account,Technographics ,Software,Hosting,Managed DNS Providers Software,,,,DNS management
Account,Technographics ,Software,IT Infrastructure,DDI Management Platform,,,,DNS
Account,Technographics ,Software,Sales Tools,Contract Analytics Software,,,,Document analysis
Account,Technographics ,Software,CAD & PLM,Engineering Document Management Software,,,,Document control
Account,Technographics ,Software,Development,PDF SDKs Software,,,,Document creation
Account,Technographics ,Software,Collaboration & Productivity,Office Suites Software,,,,Document editing
Account,Technographics ,Software,Marketplace Apps,Google Workspace Productivity Tools,,,,Document processing
Account,Technographics ,Software,Collaboration & Productivity,Online Fax Software,,,,Document transmission
Account,Technographics ,Software,Hosting,Domain Registration Providers,,,,Domain purchasing
Account,Technographics ,Software,Content Management,Website Builder Software,,,,Drag-and-drop editor
Account,Technographics ,Software,HR,Earned Wage Access Software,,,,Early wage access
Account,Technographics ,Software,Marketplace Apps,Google Workspace Teacher Resources,,,,Educational content
Account,Technographics ,Software,Marketplace Apps,Google Workspace Academic Software,,,,Educational tools
Account,Technographics ,Software,Office Management Software,Digital Business Card Software,,,,Electronic card creation
Account,Technographics ,Software,Collaboration & Productivity,Video Email Software,,,,Embedded video messages
Account,Technographics ,Software,HR,HR Analytics Software,,,,Employee data analytics
Account,Technographics ,Software,IT Management,Digital Employee Experience (DEX) Management Software,,,,Employee engagement analysis
Account,Technographics ,Software,HR,Financial Wellness Software,,,,Employee financial health tracking
Account,Technographics ,Software,HR,HRMS & HCM Software,,,,Employee management
Account,Technographics ,Software,HR,Core HR Software,,,,Employee records
Account,Technographics ,Software,HR,HR Service Delivery Software,,,,Employee self-service
Account,Technographics ,Software,ERP,Smart Buildings Software,,,,Energy efficiency
Account,Technographics ,Software,Greentech,,,,,Energy efficiency
Account,Technographics ,Software,ERP,ETO ERP Software,,,,Engineer-to-order management
Account,Technographics ,Software,Marketplace Apps,Google Workspace Communication Tools,,,,Enhanced messaging
Account,Technographics ,Software,Marketplace Apps,Google Workspace ERP Software,,,,Enterprise resource planning
Account,Technographics ,Software,Marketplace Apps,SAP Store Software,,,,ERP enhancements
Account,Technographics ,Software,Collaboration & Productivity,Calendar Software,,,,Event planning
Account,Technographics ,Software,Customer Service,Proactive Notification Software,,,,Event-triggered alerts
Account,Technographics ,Software,Professional Services,,,,,Expertise
Account,Technographics ,Software,Vertical Industry,Parks and Recreation Software,,,,Facility booking
Account,Technographics ,Software,Office Management Software,Space Management Software,,,,Facility layout optimization
Account,Technographics ,Software,Hosting,Content Delivery Network (CDN) Software,,,,Fast content delivery
Account,Technographics ,Software,IT Management,Columnar Databases,,,,Fast data retrieval
Account,Technographics ,Software,Content Management,Mobile Forms Automation Software,,,,Field data collection
Account,Technographics ,Software,Content Management,Desktop Search Software,,,,File indexing
Account,Technographics ,Software,Content Management,Document Management Software,,,,File organization
Account,Technographics ,Software,IT Infrastructure,Cloud File Storage Software,,,,File synchronization
Account,Technographics ,Software,Content Management,Cloud Content Collaboration Software,,,,File synchronization
Account,Technographics ,Software,Marketplace Apps,Google Workspace for Finance Software,,,,Financial analytics
Account,Technographics ,Software,IT Management,SaaS Spend Management Software,,,,Financial tracking
Account,Technographics ,Software,HR,Lifestyle Spending Account (LSA) Software,,,,Flexible benefit spending
Account,Technographics ,Software,Analytics Tools & Software,Drone Analytics Software,,,,Flight data analysis
Account,Technographics ,Software,Design,Font Management Software,,,,Font organization
Account,Technographics ,Software,Analytics Tools & Software,Predictive Analytics Software,,,,Forecasting models
Account,Technographics ,Software,Supply Chain & Logistics,Demand Planning Software,,,,Forecasting
Account,Technographics ,Software,Digital Advertising Tech,Mobile Advertising Software,,,,Geo-targeting
Account,Technographics ,Software,Development,IP Address Intelligence Software,,,,Geolocation data
Account,Technographics ,Software,Sales Tools,Field Sales Software,,,,Geolocation
Account,Technographics ,Software,HR,Multi-Country Payroll Software,,,,Global payroll management
Account,Technographics ,Software,Collaboration & Productivity,Objectives and Key Results (OKR) Software,,,,Goal setting
Account,Technographics ,Software,Artificial Intelligence,Proofreading Software,,,,Grammar checks
Account,Technographics ,Software,Office Management Software,Visitor Management Software,,,,Guest registration
Account,Technographics ,Software,IT Management,IT Asset Management Software,,,,Hardware and software inventory
Account,Technographics ,Software,HR,Corporate Wellness Software,,,,Health program management
Account,Technographics ,Software,Collaboration & Productivity,Video Communications Software,,,,High-definition video calls
Account,Technographics ,Software,Collaboration & Productivity,Screen and Video Capture Software,,,,High-resolution recording
Account,Technographics ,Software,IT Infrastructure,Data Center Networking Solutions,,,,High-speed connectivity
Account,Technographics ,Software,Marketplace Apps,UKG Marketplace Software,,,,HR and workforce management tools
Account,Technographics ,Software,Marketplace Apps,ADP Marketplace Apps Software,,,,HR management enhancements
Account,Technographics ,Software,Marketplace Apps,Google Workspace for HR Software,,,,Human resources management
Account,Technographics ,Software,ERP,Mixed Mode ERP Software,,,,Hybrid manufacturing support
Account,Technographics ,Software,Collaboration & Productivity,Idea Management Software,,,,Idea submission
Account,Technographics ,Software,ERP,Strategy And Innovation Roadmapping Tools,,,,Idea tracking
Account,Technographics ,Software,CAD & PLM,Photogrammetry Software,,,,Image capture
Account,Technographics ,Software,Content Management,Image Optimization Software,,,,Image compression
Account,Technographics ,Software,Digital Advertising Tech,App Monetization Platforms,,,,In-app purchasing
Account,Technographics ,Software,Collaboration & Productivity,Email Management Software,,,,Inbox organization
Account,Technographics ,Software,Sales Tools,Sales Compensation Software,,,,Incentive calculations
Account,Technographics ,Software,Vertical Industry,Smart Cities Software,,,,Infrastructure management
Account,Technographics ,Software,IT Management,Technology Scouting Software,,,,Innovation discovery
Account,Technographics ,Software,Collaboration & Productivity,Push-To-Talk (PTT) Software,,,,Instant voice communication
Account,Technographics ,Software,Supply Chain & Logistics,Sales & Ops Planning Software,,,,Integrated business planning
Account,Technographics ,Software,ERP,ERP Systems,,,,Integrated business processes
Account,Technographics ,Software,Office Management Software,Room Systems,,,,Integrated room controls
Account,Technographics ,Software,Artificial Intelligence,Data Science and Machine Learning Platforms,,,,Integrated tools
Account,Technographics ,Software,Ecosystem Service Providers,,,,,Integration capabilities
Account,Technographics ,Software,Marketplace Apps,Google Workspace Utilities Software,,,,Integration tools
Account,Technographics ,Software,Office Management Software,Digital Wayfinding Software,,,,Interactive maps
Account,Technographics ,Software,Development,API Design Tools,,,,Interface modeling
Account,Technographics ,Software,Supply Chain & Logistics,Cross Border E-Commerce Software,,,,International sales support
Account,Technographics ,Software,Vertical Industry,Home Furnishing Software,,,,Inventory control
Account,Technographics ,Software,Vertical Industry,Equipment Rental Software,,,,Inventory management
Account,Technographics ,Software,Vertical Industry,Jewelry Store Management Software,,,,Inventory management
Account,Technographics ,Software,Digital Advertising Tech,Supply Side Platforms (SSP),,,,Inventory management
Account,Technographics ,Software,HR,Contractor Payment Software,,,,Invoice management
Account,Technographics ,Software,IT Infrastructure,Virtual Private Cloud (VPC) Software,,,,Isolated network space
Account,Technographics ,Software,HR,HR Case Management Software,,,,Issue tracking
Account,Technographics ,Software,Customer Service,Complaint Management Software,,,,Issue tracking
Account,Technographics ,Software,IT Management,Incident Management Software,,,,Issue tracking
Account,Technographics ,Software,Office Management Software,Lost and Found Software,,,,Item tracking
Account,Technographics ,Software,Marketplace Apps,ServiceNow Marketplace Apps,,,,ITSM solutions
Account,Technographics ,Software,HR,Job Board Software,,,,Job posting
Account,Technographics ,Software,Vertical Industry,Repair Shop Software,,,,Job tracking
Account,Technographics ,Software,Digital Advertising Tech,Paid Search Advertising Software,,,,Keyword targeting
Account,Technographics ,Software,Customer Service,Customer Self-Service Software,,,,Knowledge bases
Account,Technographics ,Software,HR,Workforce Planning Software,,,,Labor forecasting
Account,Technographics ,Software,Vertical Industry,Forestry Software,,,,Land management
Account,Technographics ,Software,Customer Service,Multilingual Customer Support Software,,,,Language support
Account,Technographics ,Software,IT Infrastructure,Web Data Providers Software,,,,Large-scale web data extraction
Account,Technographics ,Software,Sales Tools,Sales Intelligence Software,,,,Lead generation
Account,Technographics ,Software,Sales Tools,Sales Gamification Software,,,,Leaderboards
Account,Technographics ,Software,HR,Absence Management Software,,,,Leave tracking
Account,Technographics ,Software,IT Management,Terminal Emulator Software,,,,Legacy system access
Account,Technographics ,Software,IT Management,Software Licensing Management Software,,,,License allocation
Account,Technographics ,Software,IT Management,Software Asset Management (SAM) Tools,,,,License optimization
Account,Technographics ,Software,Design,Business Music Software,,,,Licensed music libraries
Account,Technographics ,Software,IoT Management,IoT Operating Systems,,,,Lightweight OS
Account,Technographics ,Software,Customer Service,Remote Video Support Software,,,,Live video assistance
Account,Technographics ,Software,IoT Management,IoT Edge Platforms,,,,Local data processing
Account,Technographics ,Software,Development,Geofencing Software,,,,Location-based triggers
Account,Technographics ,Software,Vertical Industry,Postal Presort Software,,,,Mail sorting
Account,Technographics ,Software,Development,Location Platform Software,,,,Map integration
Account,Technographics ,Software,Marketplace Apps,Marketo LaunchPoint Apps,,,,Marketing automation enhancements
Account,Technographics ,Software,Marketplace Apps,Google Workspace for Marketing Software,,,,Marketing tools
Account,Technographics ,Software,Office Management Software,Emergency Notification Software,,,,Mass alert systems
Account,Technographics ,Software,Content Management,Digital Asset Management Software,,,,Media storage
Account,Technographics ,Software,Collaboration & Productivity,Board Management Software,,,,Meeting scheduling
Account,Technographics ,Software,Vertical Industry,Association Management Software,,,,Membership management
Account,Technographics ,Software,IT Management,Cloud Migration Assessment Tools,,,,Migration strategy planning
Account,Technographics ,Software,Artificial Intelligence,MLOps Platforms,,,,Model deployment
Account,Technographics ,Software,ERP,Systems Engineering & MBSE Tools,,,,Model-based system design
Account,Technographics ,Software,Content Management,Component Content Management Systems,,,,Modular content management
Account,Technographics ,Software,Data Privacy,Employee Identity Theft Protection Software,,,,Monitoring services
Account,Technographics ,Software,Collaboration & Productivity,Email Client Software,,,,Multi-account management
Account,Technographics ,Software,Customer Service,Customer Communications Management Software,,,,Multi-channel communication
Account,Technographics ,Software,IT Management,Cloud Management Platforms,,,,Multi-cloud management
Account,Technographics ,Software,Development,Help Authoring Tools (HAT),,,,Multi-format publishing
Account,Technographics ,Software,Collaboration & Productivity,File Reader Software,,,,Multi-format support
Account,Technographics ,Software,Development,Software Localization Tools,,,,Multi-language support
Account,Technographics ,Software,Collaboration & Productivity,Audio Conferencing Software,,,,Multi-party calling
Account,Technographics ,Software,Content Management,Translation Management Software,,,,Multilingual content coordination
Account,Technographics ,Software,Translation Services,,,,,Multilingual support
Account,Technographics ,Software,Collaboration & Productivity,Note-Taking Software,,,,Multimedia integration
Account,Technographics ,Software,IT Management,Network Automation Tools,,,,Network configuration management
Account,Technographics ,Software,IT Management,SD-WAN Solutions,,,,Network connectivity management
Account,Technographics ,Software,IT Infrastructure,Network Management Tools,,,,Network monitoring
Account,Technographics ,Software,Switches,,,,,Network optimization
Account,Technographics ,Software,IT Infrastructure,Virtual Routers,,,,Network routing capabilities
Account,Technographics ,Software,Office Management Software,Phone Verification Software,,,,Number validation
Account,Technographics ,Software,Digital Advertising Tech,Retail Media Advertising Platforms,,,,On-site advertising
Account,Technographics ,Software,Collaboration & Productivity,Document Scanning Software,,,,Optical character recognition (OCR)
Account,Technographics ,Software,IT Infrastructure,WAN Edge Infrastructure Software,,,,Optimized connectivity
Account,Technographics ,Software,Vertical Industry,Florist Software,,,,Order management
Account,Technographics ,Software,ERP,Discrete ERP Software,,,,Order management
Account,Technographics ,Software,Vertical Industry,Dry Cleaning Software,,,,Order tracking
Account,Technographics ,Software,HR,Org Chart Software,,,,Organization visualization
Account,Technographics ,Software,Collaboration & Productivity,Plagiarism Checker Software,,,,Originality scoring
Account,Technographics ,Software,Collaboration & Productivity,Other Collaboration Software,,,,Other Collaboration Software
Account,Technographics ,Software,Content Management,Other Content Software,,,,Other Content Software
Account,Technographics ,Software,Digital Advertising Tech,Other Digital Advertising Software,,,,Other Digital Advertising Software
Account,Technographics ,Software,Collaboration & Productivity,Other Email Software,,,,Other Email Software
Account,Technographics ,Software,HR,Other HR Software,,,,Other HR Software
Account,Technographics ,Software,IoT Management,Other IoT Software,,,,Other IoT Software
Account,Technographics ,Software,Digital Advertising Tech,Other Publisher Management Software,,,,Other Publisher Management Software
Account,Technographics ,Software,ERP,3D Parts Catalog Software,,,,Part visualization
Account,Technographics ,Software,HR,Pay Equity Software,,,,Pay gap analysis
Account,Technographics ,Software,HR,Payroll Software,,,,Payroll processing
Account,Technographics ,Software,Development,Load Testing Tools,,,,Performance benchmarking
Account,Technographics ,Software,CAD & PLM,Simulation & CAE Software,,,,Performance prediction
Account,Technographics ,Software,HR,Employee Perks Software,,,,Perk management
Account,Technographics ,Software,Vertical Industry,Parking Management Software,,,,Permit management
Account,Technographics ,Software,Digital Advertising Tech,Social Media Advertising Software,,,,Platform-specific ad tools
Account,Technographics ,Software,Vertical Industry,Cemetery Software,,,,Plot management
Account,Technographics ,Software,Content Management,WordPress Management Tools,,,,Plugin management
Account,Technographics ,Software,Governance,,,,,Policy management
Account,Technographics ,Software,Development,Component Libraries Software,,,,Pre-built components
Account,Technographics ,Software,Office Management Software,Print Management Solutions,,,,Print tracking
Account,Technographics ,Software,Data Privacy,Data Privacy Management Software,,,,Privacy policy enforcement
Account,Technographics ,Software,IT Infrastructure,Data Warehouse Automation Software,,,,Process automation
Account,Technographics ,Software,ERP,Process ERP Software,,,,Process control
Account,Technographics ,Software,Business Services,,,,,Process optimization
Account,Technographics ,Software,CAD & PLM,Product Lifecycle Management (PLM) Software,,,,Process oversight
Account,Technographics ,Software,ERP,Manufacturing Execution System (MES) Software,,,,Production monitoring
Account,Technographics ,Software,Vertical Industry,MPM and MbM Technology for Process Manufacturing Software,,,,Production monitoring
Account,Technographics ,Software,ERP,Advanced Planning and Scheduling (APS) Software,,,,Production planning
Account,Technographics ,Software,HR,Employee Monitoring Software,,,,Productivity tracking
Account,Technographics ,Software,ERP,Project-Based ERP Software,,,,Project tracking
Account,Technographics ,Software,Marketplace Apps,Google Workspace Project Management Software,,,,Project tracking
Account,Technographics ,Software,Collaboration & Productivity,Survey Software,,,,Questionnaire design
Account,Technographics ,Software,Content Management,Live Blog Software,,,,Real-time content updates
Account,Technographics ,Software,Vertical Industry,Currency Exchange Bureau Software,,,,Real-time currency rates
Account,Technographics ,Software,ERP,Supervisory Control and Data Acquisition (SCADA) Software,,,,Real-time data monitoring
Account,Technographics ,Software,ERP,Business Activity Monitoring Software,,,,Real-time data tracking
Account,Technographics ,Software,Customer Service,Live Chat Software,,,,Real-time messaging
Account,Technographics ,Software,Artificial Intelligence,Video Surveillance Software,,,,Real-time monitoring
Account,Technographics ,Software,IT Management,IT Alerting Software,,,,Real-time notifications
Account,Technographics ,Software,IT Infrastructure,Server Monitoring Software,,,,Real-time performance tracking
Account,Technographics ,Software,Customer Service,Co-Browsing Software,,,,Real-time screen sharing
Account,Technographics ,Software,Development,Crowd Testing Tools,,,,Real-world testing environments
Account,Technographics ,Software,Vertical Industry,Bakery Software,,,,Recipe management
Account,Technographics ,Software,Vertical Industry,Camp Management Software,,,,Registrations
Account,Technographics ,Software,IT Infrastructure,Graph Databases,,,,Relationship data modeling
Account,Technographics ,Software,IT Infrastructure,Remote Desktop Software,,,,Remote access capabilities
Account,Technographics ,Software,IT Infrastructure,Managed Workplace Services (MWS) Software,,,,Remote IT support
Account,Technographics ,Software,Office Management Software,Hybrid Enablement Software,,,,Remote work support
Account,Technographics ,Software,Data Privacy,Data Subject Access Request (DSAR) Software,,,,Request management
Account,Technographics ,Software,IT Management,Auto Scaling Software,,,,Resource adjustment based on demand
Account,Technographics ,Software,IT Infrastructure,Server Virtualization Software,,,,Resource management
Account,Technographics ,Software,IT Infrastructure,Data Center Infrastructure Management (DCIM) Software,,,,Resource monitoring
Account,Technographics ,Software,Office Management Software,Meeting Room Booking Systems,,,,Resource scheduling
Account,Technographics ,Software,HR,401(k) Software,,,,Retirement plan management
Account,Technographics ,Software,Supply Chain & Logistics,Returns Management Software,,,,Return policy enforcement
Account,Technographics ,Software,Sales Tools,Revenue Operations & Intelligence (RO&I) Software,,,,Revenue forecasting
Account,Technographics ,Software,B2B Marketplaces,Ride Sharing Software,,,,Ride matching
Account,Technographics ,Software,Data Privacy,Privacy Impact Assessment (PIA) Software,,,,Risk analysis tools
Account,Technographics ,Software,Risk & Compliance,,,,,Risk assessment
Account,Technographics ,Software,Vertical Industry,Waste Management Software,,,,Route optimization
Account,Technographics ,Software,Supply Chain & Logistics,Direct Store Delivery Software,,,,Route planning
Account,Technographics ,Software,Vertical Industry,Moving Company Software,,,,Route planning
Account,Technographics ,Software,HR,Compensation Planning Software,,,,Salary benchmarking
Account,Technographics ,Software,Development,Cloud Platform as a Service (PaaS) Software,,,,Scalability
Account,Technographics ,Software,Hosting,Cloud Application Hosting Providers,,,,Scalable infrastructure
Account,Technographics ,Software,IT Infrastructure,Infrastructure as a Service (IaaS) Providers,,,,Scalable infrastructure
Account,Technographics ,Software,Customer Service,Field Service Management Software,,,,Scheduling optimization
Account,Technographics ,Software,Vertical Industry,Pest Control Software,,,,Scheduling
Account,Technographics ,Software,Vertical Industry,Cleaning Services Software,,,,Scheduling
Account,Technographics ,Software,Commerce,Omnichannel Commerce Software,,,,Seamless customer experience across channels
Account,Technographics ,Software,Digital Advertising Tech,Search Monetization Platforms,,,,Search-driven revenue
Account,Technographics ,Software,Content Management,Client Portal Software,,,,Secure client access
Account,Technographics ,Software,Hosting,Enterprise Content Delivery Network (eCDN) Software,,,,Secure content distribution
Account,Technographics ,Software,Data Privacy,Data Clean Room Software,,,,Secure data analysis environments
Account,Technographics ,Software,IT Management,Data Destruction Software,,,,Secure data erasure
Account,Technographics ,Software,IT Infrastructure,Data Exchange Platforms,,,,Secure data sharing
Account,Technographics ,Software,IT Infrastructure,Guest Wi-Fi Providers,,,,Secure guest access
Account,Technographics ,Software,Analytics Tools & Software,Text Analysis Software,,,,Sentiment analysis
Account,Technographics ,Software,Customer Service,Feedback Analytics Software,,,,Sentiment analysis
Account,Technographics ,Software,Analytics Tools & Software,Time Series Intelligence Software,,,,Sequential data analysis
Account,Technographics ,Software,IT Management,IT Service Management Tools,,,,Service request handling
Account,Technographics ,Software,Vertical Industry,Coaching Software,,,,Session scheduling
Account,Technographics ,Software,ERP,Equity Management Software,,,,Share tracking
Account,Technographics ,Software,HR,Employee Scheduling Software,,,,Shift scheduling
Account,Technographics ,Software,Converged Infrastructure,,,,,Simplified management
Account,Technographics ,Software,HR,Talent Marketplace Platforms,,,,Skill matching
Account,Technographics ,Software,Collaboration & Productivity,Presentation Software,,,,Slide design
Account,Technographics ,Software,Customer Service,Social Customer Service Software,,,,Social media integration
Account,Technographics ,Software,Value-Added Resellers (VARs),,,,,Solution customization
Account,Technographics ,Software,Design,Audio Editing Software,,,,Sound effects library
Account,Technographics ,Software,Office Management Software,Desk Booking Software,,,,Space reservation systems
Account,Technographics ,Software,Collaboration & Productivity,Email Software,,,,Spam filtering
Account,Technographics ,Software,CAD & PLM,GIS Software,,,,Spatial data analysis
Account,Technographics ,Software,Office Management Software,Other Office Software,,,,Specialized tools for various office needs
Account,Technographics ,Software,IT Management,Office 365 Management Tools,,,,Subscription management
Account,Technographics ,Software,IT Management,SaaS Operations Management Software,,,,Subscription oversight
Account,Technographics ,Software,ERP,Distribution ERP Software,,,,Supply chain management
Account,Technographics ,Software,IT Infrastructure,Remote Support Software,,,,Support ticket management
Account,Technographics ,Software,Customer Service,Enterprise Feedback Management Software,,,,Survey design
Account,Technographics ,Software,IT Management,Enterprise Architecture Tools,,,,System design modeling
Account,Technographics ,Software,IT Management,OS Imaging & Deployment Software,,,,System imaging
Account,Technographics ,Software,IT Infrastructure,Operating Systems,,,,System management
Account,Technographics ,Software,IT Management,Disk Cleanup Software,,,,System optimization
Account,Technographics ,Software,HR,Freelance Platforms,,,,Talent marketplace
Account,Technographics ,Software,HR,Freelancer Management Systems,,,,Talent sourcing
Account,Technographics ,Software,Digital Advertising Tech,Ad Networks Software,,,,Targeted ad placement
Account,Technographics ,Software,IT Management,Workload Automation Software,,,,Task scheduling
Account,Technographics ,Software,Servers Staffing Services,,,,,Technical skills
Account,Technographics ,Software,Collaboration & Productivity,Document Generation Software,,,,Template creation
Account,Technographics ,Software,Design,Display Ad Design Software,,,,Template libraries
Account,Technographics ,Software,Design,Logo Design Tools Software,,,,Template-based designs
Account,Technographics ,Software,Development,Test Management Tools,,,,Test case creation
Account,Technographics ,Software,Development,Service Virtualization Software,,,,Test environment simulation
Account,Technographics ,Software,Collaboration & Productivity,PDF Editors,,,,Text editing
Account,Technographics ,Software,Content Management,OCR Software,,,,Text recognition
Account,Technographics ,Hardware,Security,Other IT Security Software,,,,Threat detection
Account,Technographics ,Software,Customer Service,Help Desk Software,,,,Ticket management
Account,Technographics ,Software,IT Management,Service Desk Software,,,,Ticket management
Account,Technographics ,Software,Vertical Industry,Amusement Park Management Software,,,,Ticket sales
Account,Technographics ,Software,HR,Time & Attendance Software,,,,Time tracking
Account,Technographics ,Software,HR,Workforce Management Software,,,,Time tracking
Account,Technographics ,Software,Development,Feature Management Software,,,,Toggle features
Account,Technographics ,Software,CAD & PLM,Computer-Aided Manufacturing (CAM) Software,,,,Toolpath generation
Account,Technographics ,Software,Vertical Industry,eSports Management Software,,,,Tournament organization
Account,Technographics ,Software,Development,Requirements Management Software,,,,Traceability
Account,Technographics ,Software,Supply Chain & Logistics,Global Trade Management Software,,,,Trade compliance
Account,Technographics ,Software,Digital Advertising Tech,Click Fraud Software,,,,Traffic analysis
Account,Technographics ,Software,IT Infrastructure,Load Balancing Software,,,,Traffic distribution
Account,Technographics ,Software,Development,API Management Tools,,,,Traffic management
Account,Technographics ,Software,Customer Service,Customer Education Software,,,,Training modules
Account,Technographics ,Software,Supply Chain & Logistics,Logistics Intelligence Software,,,,Transportation optimization
Account,Technographics ,Software,Content Management,Design Systems Software,,,,UI consistency
Account,Technographics ,Software,Digital Advertising Tech,Cross-Channel Advertising Software,,,,Unified campaign management
Account,Technographics ,Software,Development,Portals Software,,,,User access control
Account,Technographics ,Software,Analytics Tools & Software,Visitor Behavior Intelligence Software,,,,User activity tracking
Account,Technographics ,Software,Data Privacy,Identity Verification Software,,,,User authentication
Account,Technographics ,Software,Data Privacy,Consent Management Platforms,,,,User consent tracking
Account,Technographics ,Software,IT Management,Digital Experience Monitoring (DEM) Software,,,,User experience tracking
Account,Technographics ,Software,Collaboration & Productivity,Digital Adoption Platforms,,,,User guidance
Account,Technographics ,Software,Content Management,Commenting Systems,,,,User interaction enhancement
Account,Technographics ,Software,HR,Vaccine Tracking Software,,,,Vaccination status tracking
Account,Technographics ,Software,Design,Other Design Software,,,,Varied tools for specific design needs
Account,Technographics ,Software,Analytics Tools & Software,Other Analytics Software,,,,Varies depending on the specific application
Account,Technographics ,Software,Sales Tools,Other Sales Software,,,,Varies per specific application
Account,Technographics ,Software,Supply Chain & Logistics,Other Supply & Logistics Software,,,,Various tools for logistics and supply chain management
Account,Technographics ,Software,Supply Chain & Logistics,Yard Management Software,,,,Vehicle tracking
Account,Technographics ,Software,Development,API Documentation Management Software,,,,Versioning
Account,Technographics ,Software,Digital Advertising Tech,Video Advertising Software,,,,Video ad creation
Account,Technographics ,Software,Content Management,Video CMS Software,,,,Video content management
Account,Technographics ,Software,Development,Video Platform as a Service (VPaaS) Software,,,,Video encoding
Account,Technographics ,Software,IT Infrastructure,Desktop as a Service (DaaS) Providers,,,,Virtual desktops
Account,Technographics ,Software,Collaboration & Productivity,Video Conferencing Software,,,,Virtual meeting rooms
Account,Technographics ,Software,Data Privacy,Cookie Tracking Software,,,,Visitor tracking
Account,Technographics ,Software,Collaboration & Productivity,Mind Mapping Software,,,,Visual organization tools
Account,Technographics ,Software,Vertical Industry,Architectural Rendering Software,,,,Visualization tools
Account,Technographics ,Software,HR,Corporate Volunteering Platforms,,,,Volunteer opportunity matching
Account,Technographics ,Software,Vertical Industry,Voting Management Software,,,,Voter registration
Account,Technographics ,Software,Development,Software Supply Chain Security Solutions,,,,Vulnerability scanning
Account,Technographics ,Software,ERP,Warranty Management Software,,,,Warranty tracking
Account,Technographics ,Software,Collaboration & Productivity,Bookmark Manager Software,,,,Web content organization
Account,Technographics ,Software,Development,WebOps Platforms,,,,Website management
Account,Technographics ,Software,Design,Web Font Marketplaces,,,,Wide range of fonts
Account,Technographics ,Software,IT Management,Wireless Expense Management (WEM) Software,,,,Wireless service management
Account,Technographics ,Software,IoT Management,Connected Worker Platforms,,,,Worker safety monitoring
Account,Technographics ,Software,Sales Tools,Contract Lifecycle Management (CLM) Software,,,,Workflow automation
Account,Technographics ,Software,Development,Internal Developer Platforms,,,,Workflow automation
Account,Technographics ,Software,CAD & PLM,Urban Planning and Design Software,,,,Zoning regulation tools
Account,Relevance Signals,Growth,,,,,,1-mo Headcount Growth: Negative
Account,Relevance Signals,Growth,,,,,,1-mo Headcount Growth: Neutral
Account,Relevance Signals,Growth,,,,,,1-mo Headcount Growth: Positive
Account,Technographics ,Software,Design,3D Design Software,3D Modeling Software,,,3D modeling
Account,Technographics ,Software,Design,3D Design Software,3D Painting Software,,,3D painting
Account,Technographics ,Software,Design,3D Design Software,3D Rendering Software,,,3D rendering
Account,Relevance Signals,Growth,,,,,,6-mo Headcount Growth: 1% to 10%
Account,Relevance Signals,Growth,,,,,,6-mo Headcount Growth: 10% to 20%
Account,Relevance Signals,Growth,,,,,,6-mo Headcount Growth: 20%+
Account,Relevance Signals,Growth,,,,,,6-mo Headcount Growth: Neutral
Account,GTM & Customer Engagement,,,,,,,Accessibility Page
Account,Firmographics,Address,,,,,,Account City Details
Account,Firmographics,Address,,,,,,Account Country
Account,Firmographics,Address,,,,,,Account Country Code
Account,Firmographics,Address,,,,,,Account Region
Account,Firmographics,Address,,,,,,Account Region Code
Account,Firmographics,Address,,,,,,Account State Details
Account,Firmographics,Address,,,,,,Account Street Details
Account,Firmographics,Address,,,,,,Account Zip Code Details
Account,Technographics ,Software,ERP,Accounting & Finance Software,Order Management Software,,,Order management
Account,Technographics ,Software,ERP,Accounting & Finance Software,Accounting Software,,,Accounting software
Account,Technographics ,Software,ERP,Accounting & Finance Software,Accounting Practice Management Software,,,Accounting practice management
Account,Technographics ,Software,ERP,Accounting & Finance Software,Accounts Receivable Software,,,Accounts receivable
Account,Technographics ,Software,ERP,Accounting & Finance Software,Accounts Payable Automation Software,,,Accounts payable automation
Account,Technographics ,Software,ERP,Accounting & Finance Software,Billing Software,,,Billing software
Account,Technographics ,Software,ERP,Accounting & Finance Software,Budgeting and Forecasting Software,,,Budgeting
Account,Technographics ,Software,ERP,Accounting & Finance Software,Corporate Performance Management (CPM) Software,,,Corporate performance management
Account,Technographics ,Software,ERP,Accounting & Finance Software,Corporate Tax Software,,,Corporate tax
Account,Technographics ,Software,ERP,Accounting & Finance Software,Deduction Management Software,,,Deduction management
Account,Technographics ,Software,ERP,Accounting & Finance Software,Enterprise Payment Software,,,Enterprise payment processing
Account,Technographics ,Software,ERP,Accounting & Finance Software,Financial Analysis Software,,,Financial analysis
Account,Technographics ,Software,ERP,Accounting & Finance Software,Financial Close Software,,,Financial close
Account,Technographics ,Software,ERP,Accounting & Finance Software,Financial Reconciliation Software,,,Financial reconciliation
Account,Technographics ,Software,ERP,Accounting & Finance Software,Foreign Exchange Software,,,Foreign exchange
Account,Technographics ,Software,ERP,Accounting & Finance Software,Freelance Tax Software,,,Freelance tax management
Account,Technographics ,Software,ERP,Accounting & Finance Software,Invoice Management Software,,,Invoice management
Account,Technographics ,Software,ERP,Accounting & Finance Software,Other Finance & Admin. Software,,,Finance software
Account,Technographics ,Software,ERP,Accounting & Finance Software,Professional Tax Software,,,Professional tax software
Account,Technographics ,Software,ERP,Accounting & Finance Software,Recurring Revenue Finance Software,,,Recurring revenue management
Account,Technographics ,Software,ERP,Accounting & Finance Software,Remittance & Money Transfer Software,,,Remittance
Account,Technographics ,Software,ERP,Accounting & Finance Software,Revenue Management Software,,,Revenue management
Account,Technographics ,Software,ERP,Accounting & Finance Software,Sales Tax and VAT Compliance Software,,,Sales tax compliance
Account,Technographics ,Software,ERP,Accounting & Finance Software,Travel & Expense Software,Expense Management Software,,Expense reporting
Account,Technographics ,Software,ERP,Accounting & Finance Software,Travel & Expense Software,Mileage Tracking Software,,Mileage logging
Account,Technographics ,Software,ERP,Accounting & Finance Software,Treasury Management Systems,,,Treasury management
Account,GTM & Customer Engagement,,,,,,,Affiliate Program
Person,Demographics,Identity,,,,,,Age
Account,Technographics ,Software,Commerce,E-Commerce Software,Age Verification Software,,,Age verification
Account,GTM & Customer Engagement,,,,,,,Agency Program
Account,Technographics ,Software,Vertical Industry,Agriculture Software,Connected Agriculture Software,,,Connected agriculture
Account,Technographics ,Software,Vertical Industry,Agriculture Software,Crop Management Software,,,Crop management
Account,Technographics ,Software,Vertical Industry,Agriculture Software,Farm Management Software,,,Farm management
Account,Technographics ,Software,Vertical Industry,Agriculture Software,Livestock Management Software,,,Livestock management
Account,Technographics ,Software,Vertical Industry,Agriculture Software,Other Agriculture Software,,,Agriculture software
Account,Technographics ,Software,Vertical Industry,Agriculture Software,Smart Irrigation Systems,,,Smart irrigation
Account,Technographics ,Software,Vertical Industry,Agriculture Software,UAV Software,,,UAV software
Account,Technographics ,Software,Artificial Intelligence,Generative AI Software,AI Chatbots Software,,,Automated chat responses
Account,Technographics ,Software,Artificial Intelligence,Generative AI Software,AI Code Generation Software,,,AI code generation
Account,Technographics ,Software,Artificial Intelligence,Generative AI Software,AI Content Creation Platforms Software,,,Content creation
Account,Technographics ,Software,Artificial Intelligence,Generative AI Software,Synthetic Media Software,AI Content Detectors Software,,Content analysis
Account,Technographics ,Software,Artificial Intelligence,Generative AI Software,Synthetic Media Software,AI Image Generators Software,,AI image creation
Account,GTM & Customer Engagement,,,,,,,AI Messaging
Account,Technographics ,Software,Artificial Intelligence,Generative AI Software,Synthetic Media Software,AI Video Generators,,Video generation
Account,Technographics ,Software,Artificial Intelligence,Generative AI Software,Synthetic Media Software,AI Writing Assistants,,Content suggestions
Account,Technographics ,Hardware,Security,Endpoint Protection Software,Antivirus Software,,,Antivirus protection
Account,GTM & Customer Engagement,,,,,,,API Docs
Account,Technographics ,Hardware,Security,Cloud Security Software,API Security Tools,,,API security
Account,Technographics ,Software,Vertical Industry,Apparel Software,Apparel Design Software,,,Apparel design
Account,Technographics ,Software,Vertical Industry,Apparel Software,Other Apparel Software,,,Apparel software
Account,Technographics ,Software,Development,Application Development Software,Application Development Platforms,,,Application development
Account,Technographics ,Software,Development,Application Development Software,Java Development Kit (JDK) Distributions,,,Java development kits
Account,Technographics ,Software,Development,Application Development Software,Java Development Tools,,,Java development
Account,Technographics ,Software,Development,Application Development Software,Mobile Development Software,Mobile Development Platforms,,Mobile app development
Account,Technographics ,Software,Development,Application Development Software,Mobile Development Software,Drag and Drop App Builder Software,,No-code app design
Account,Technographics ,Software,Development,Application Development Software,Mobile Development Software,Mobile Development Frameworks,,Mobile frameworks
Account,Technographics ,Software,Development,Application Development Software,Mobile Development Software,Mobile Backend-as-a-Service (mBaaS) Software,,Backend services
Account,Technographics ,Software,Development,Application Development Software,Mobile Development Software,Mobile App Debugging Tools,,App debugging
Account,Technographics ,Software,Development,Application Development Software,Mobile Development Software,Mobile App Testing Software,,Automated testing
Account,Technographics ,Software,Development,Application Development Software,Mobile Development Software,Enterprise App Store Software,,Enterprise apps
Account,Technographics ,Software,Development,Application Development Software,Mobile Development Software,Mobile Analytics Software,Mobile App Analytics Tools,App usage analytics
Account,Technographics ,Software,Development,Application Development Software,Mobile Development Software,Mobile Analytics Software,Mobile Crash Reporting Software,App usage analysis
Account,Technographics ,Software,Development,Application Development Software,Mobile Development Software,Mobile App Optimization Software,,App performance improvement
Account,Technographics ,Software,Development,Application Development Software,Rapid Application Development (RAD) Software,Low-Code Development Platforms,,Visual programming
Account,Technographics ,Software,Development,Application Development Software,Rapid Application Development (RAD) Software,No-Code Development Platforms,,No-code platforms
Account,Technographics ,Software,Development,Application Development Software,Rapid Application Development (RAD) Software,Workplace Innovation Platforms,,Innovation platforms
Account,Technographics ,Hardware,Security,Cloud Security Software,Application Security Posture Management (ASPM) Software,,,Application security posture
Account,Technographics ,Software,IT Infrastructure,Application Server Software,Asset Tokenization Platforms,,,Asset tokenization
Account,Technographics ,Software,IT Infrastructure,Application Server Software,Blockchain Analysis Tools,,,Blockchain analysis
Account,Technographics ,Software,IT Infrastructure,Application Server Software,Blockchain as a Service Providers,,,Blockchain services
Account,Technographics ,Software,IT Infrastructure,Application Server Software,Blockchain Payment Systems,,,Blockchain payments
Account,Technographics ,Software,IT Infrastructure,Application Server Software,Blockchain Platforms,,,Blockchain platforms
Account,Technographics ,Software,IT Infrastructure,Application Server Software,Blockchain Security Software,,,Blockchain security
Account,Technographics ,Software,IT Infrastructure,Application Server Software,Cryptocurrency Software,Crypto Accounting Software,,Crypto accounting
Account,Technographics ,Software,IT Infrastructure,Application Server Software,Cryptocurrency Software,Cryptocurrency Custody Software,,Secure storage
Account,Technographics ,Software,IT Infrastructure,Application Server Software,Cryptocurrency Software,Cryptocurrency Exchanges,,Trading platforms
Account,Technographics ,Software,IT Infrastructure,Application Server Software,Cryptocurrency Software,Crypto Mining Software,,Mining monitoring
Account,Technographics ,Software,IT Infrastructure,Application Server Software,Cryptocurrency Software,Cryptocurrency Payment Gateways,,Payment gateways
Account,Technographics ,Software,IT Infrastructure,Application Server Software,Cryptocurrency Software,Cryptocurrency Remittance Software,,Remittance services
Account,Technographics ,Software,IT Infrastructure,Application Server Software,NFT Platforms,,,NFT platforms
Account,Technographics ,Software,IT Infrastructure,Application Server Software,Smart Contracts Software,,,Smart contracts
Account,Technographics ,Hardware,Security,Application Security Software,Application Shielding Software,,,Application shielding
Account,Technographics ,Software,AR/VR,Augmented Reality Software,AR Collaboration Tools,,,AR collaboration
Account,Technographics ,Software,AR/VR,Augmented Reality Software,Augmented Reality (AR) Development Software,AR WYSIWYG Editor Software,,Drag-and-drop AR tools
Account,Technographics ,Software,Artificial Intelligence,Deep Learning Software,Artificial Neural Network Software,,,Deep learning
Account,Technographics ,Software,ERP,Asset Management Software,Facility Management Software,,,Facility management
Account,Technographics ,Software,ERP,Asset Management Software,Asset Leasing Software,,,Asset leasing
Account,Technographics ,Software,ERP,Asset Management Software,Asset Performance Management Software,,,Asset performance management
Account,Technographics ,Software,ERP,Asset Management Software,Asset Tracking Software,,,Asset tracking
Account,Technographics ,Software,ERP,Asset Management Software,Calibration Software,,,Calibration software
Account,Technographics ,Software,ERP,Asset Management Software,CMMS Software,,,CMMS software
Account,Technographics ,Software,ERP,Asset Management Software,Enterprise Asset Management (EAM) Software,,,Enterprise asset management
Account,Technographics ,Software,ERP,Asset Management Software,Infrastructure Asset Management Software,,,Infrastructure asset management
Account,Technographics ,Software,ERP,Asset Management Software,Predictive Maintenance Software,,,Predictive maintenance
Account,Technographics ,Software,ERP,Asset Management Software,Tool Tracking Software,,,Tool tracking
Account,Technographics ,Hardware,Security,Vulnerability Management Software,Attack Surface Management Software,,,Attack surface management
Account,Technographics ,Software,AR/VR,Augmented Reality Software,Augmented Reality (AR) Content Management Systems,,,AR content management
Account,Technographics ,Software,AR/VR,Augmented Reality Software,Augmented Reality (AR) Game Engine,,,AR game engine
Account,Technographics ,Software,AR/VR,Augmented Reality Software,Augmented Reality (AR) Development Software,Augmented Reality (AR) SDK Software,,3D object placement
Account,Technographics ,Software,AR/VR,Augmented Reality Software,Augmented Reality (AR) Training Simulator Software,,,AR training simulation
Account,Technographics ,Software,AR/VR,Augmented Reality Software,Augmented Reality (AR) Visualization Software,,,AR visualization
Account,Technographics ,Software,Artificial Intelligence,Active Learning Tools Software,Conversational Intelligence Software,AI Agents,,Automated responses
Account,Technographics ,Software,Vertical Industry,Automotive Software,Automotive Digital Retailing Software,,,Automotive digital retailing
Account,Technographics ,Software,Vertical Industry,Automotive Software,Automotive Marketing Software,,,Automotive marketing
Account,Technographics ,Software,Vertical Industry,Automotive Software,Auto Repair Software,,,Auto repair
Account,Technographics ,Software,Vertical Industry,Automotive Software,Car Dealer Software,,,Car dealer software
Account,Technographics ,Software,Vertical Industry,Automotive Software,Car Rental Software,,,Car rental software
Account,Technographics ,Software,Vertical Industry,Automotive Software,Connected Car Software,,,Connected car
Account,Technographics ,Software,Vertical Industry,Automotive Software,Other Automotive Software,,,Automotive software
Account,Technographics ,Software,Vertical Industry,Automotive Software,Towing Software,,,Towing software
Account,Technographics ,Software,Vertical Industry,Aviation Software,Airline Reservations Software,,,Airline reservations
Account,Technographics ,Software,Vertical Industry,Aviation Software,Airline Route Planning Software,,,Airline route planning
Account,Technographics ,Software,Vertical Industry,Aviation Software,Aviation Authoring Software,,,Aviation authoring
Account,Technographics ,Software,Vertical Industry,Aviation Software,Aviation Document Distribution Software,,,Aviation document distribution
Account,Technographics ,Software,Vertical Industry,Aviation Software,Aviation MRO Software,,,Aviation MRO
Account,Technographics ,Software,Vertical Industry,Aviation Software,Flight Operation Manual Authoring Software,,,Flight operation manual authoring
Account,Technographics ,Hardware,Security,Identity Management Software,Biometric Authentication Software,,,Biometric authentication
Account,Technographics ,Hardware,Servers,,,,,Blade
Account,GTM & Customer Engagement,,,,,,,Blogs
Account,Technographics ,Hardware,Security,Web Security Software,Bot Detection and Mitigation Software,,,Threat mitigation
Account,Technographics ,Software,Commerce,E-Commerce Software,Brand Protection Software,,,Brand protection
Account,Technographics ,Hardware,Security,System Security Software,Breach and Attack Simulation (BAS) Software,,,Breach simulation
Account,Technographics ,Software,Vertical Industry,"Wine, Beer and Spirits Software",Brewery Software,,,Brewery software
Person,Demographics,Device Info,,,,,,Browser
Account,Technographics ,Hardware,Security,Web Security Software,Browser Isolation Software,,,Browser isolation
Account,Technographics ,Software,CAD & PLM,CAD Software,Building Design and Building Information Modeling (BIM) Software,,,Building design
Account,Technographics ,Software,Collaboration & Productivity,Internal Communications Software,Business Instant Messaging Software,,,Instant messaging
Account,Firmographics,Identity,,,,,,Business Model
Account,Technographics ,Hardware,Security,Network Security Software,Business VPN Software,,,Business VPN
Account,GTM & Customer Engagement,,,,,,,Buy
Account,Technographics ,Software,CAD & PLM,CAD Software,CAD Data Exchange Software,,,CAD data exchange
Account,Technographics ,Software,CAD & PLM,CAD Software,CAD Libraries,,,CAD libraries
Account,Technographics ,Software,CAD & PLM,CAD Software,CAD Viewers,,,CAD viewers
Account,Technographics ,Software,Customer Service,Call & Contact Center Software,Call Center Infrastructure (CCI) Software,,,Call center infrastructure
Account,Technographics ,Software,Customer Service,Call & Contact Center Software,Contact Center Software,,,Contact center software
Account,Technographics ,Software,Customer Service,Call & Contact Center Software,Contact Center Knowledge Base Software,,,Contact center knowledge base
Account,Technographics ,Software,Customer Service,Call & Contact Center Software,Contact Center Workforce Software,,,Workforce management
Account,Technographics ,Software,Customer Service,Call & Contact Center Software,Speech Analytics Software,,,Speech analytics
Account,Technographics ,Software,Vertical Industry,Cannabis Industry Software,Cannabis POS Systems,,,Cannabis POS
Account,Technographics ,Software,Vertical Industry,Cannabis Industry Software,Other Cannabis Software,,,Cannabis software
Account,Technographics ,Software,Vertical Industry,Cannabis Industry Software,Seed to Sale Software,,,Seed to sale
Person,Relevance Signals,Professional,,,,,,Career Changes
Account,Technographics ,Software,Commerce,E-Commerce Software,Catalog Management Software,,,Catalog management
Account,Technographics ,Hardware,Security,Confidentiality Software,Certificate Lifecycle Management (CLM) Software,,,Certificate lifecycle management
Account,GTM & Customer Engagement,,,,,,,Certification
Account,Technographics ,Software,Sales Tools,Partnerships Management,Channel Incentives Management (CIM) Software,,,Incentive management
Account,Technographics ,Software,Vertical Industry,Church Software,Church Presentation Software,,,Church presentation software
Account,Technographics ,Software,Vertical Industry,Church Software,Church Website Builder Software,,,Church website builder
Account,Technographics ,Software,Vertical Industry,Church Software,Other Religious Institutions Software,,,Religious institutions software
Person,Demographics,Identity,,,,,,Citizenship and Immigration
Account,Technographics ,Software,CAD & PLM,CAD Software,Civil Engineering Design Software,,,Civil engineering design
Account,Technographics ,Hardware,Security,Web Security Software,Client-Side Protection Solutions,,,Client-side protection
Account,Technographics ,Hardware,Security,Cloud Security Software,Cloud Access Security Broker (CASB) Software,,,Cloud security
Account,Technographics ,Hardware,Security,Cloud Security Software,Cloud Compliance Software,,,Cloud compliance
Account,Technographics ,Hardware,Security,Cloud Security Software,Cloud Data Security Software,,,Cloud data protection
Account,Technographics ,Hardware,Security,Cloud Security Software,Cloud Detection and Response (CDR) Software,,,Cloud detection
Account,Technographics ,Hardware,Security,Identity Management Software,Cloud Directory Services,,,Cloud directory services
Account,Technographics ,Hardware,Security,Cloud Security Software,Cloud Edge Security Software,,,Cloud edge protection
Account,Technographics ,Hardware,Security,Email Security Software,Cloud Email Security Solutions,,,Cloud email security
Account,Technographics ,Hardware,Security,Cloud Security Software,Cloud File Security Software,,,File security
Account,Technographics ,Software,Sales Tools,Partnerships Management,Cloud GTM Platforms,,,Cloud GTM strategies
Account,Technographics ,Hardware,Security,Cloud Security Software,Cloud Infrastructure Entitlement Management (CIEM) Software,,,Cloud entitlement management
Account,Technographics ,Hardware,Security,Cloud Security Software,Cloud Security Monitoring and Analytics Software,,,Cloud security analytics
Account,Technographics ,Hardware,Security,Cloud Security Software,Cloud Security Posture Management (CSPM) Software,,,Cloud posture management
Account,Technographics ,Hardware,Storage,,,,,Cloud Storage
Account,Technographics ,Hardware,Security,Cloud Security Software,Cloud Workload Protection Platforms,,,Workload protection
Account,Technographics ,Software,Collaboration & Productivity,Team Collaboration Software,Collaborative Whiteboard Software,,,Collaborative whiteboarding
Account,GTM & Customer Engagement,,,,,,,Community
Account,Technographics ,Software,Vertical Industry,Construction Software,Construction Management Software,Construction Project Management Software,,Construction project tracking
Account,Technographics ,Software,Vertical Industry,Construction Software,Construction Management Software,Bid Management Software,,Bid tracking
Account,Technographics ,Software,Vertical Industry,Construction Software,Construction Management Software,Construction Data Analytics Software,,Construction data insights
Account,Technographics ,Software,Vertical Industry,Construction Software,Construction Management Software,Construction Drawing Management Software,,Blueprint management
Account,Technographics ,Software,Vertical Industry,Construction Software,Construction Management Software,Construction ERP Software,,ERP solutions
Account,Technographics ,Software,Vertical Industry,Construction Software,Construction Management Software,Construction Estimating Software,,Construction estimates
Account,Technographics ,Software,Vertical Industry,Construction Software,Construction Management Software,Construction Scheduling Software,,Project scheduling
Account,Technographics ,Software,Vertical Industry,Construction Software,Construction Management Software,Prequalification Software,,Prequalification assessments
Account,Technographics ,Software,Vertical Industry,Construction Software,Construction Management Software,Punch List Software,,Punch list creation
Account,Technographics ,Software,Vertical Industry,Construction Software,Construction Management Software,Takeoff Software,,Takeoff software
Account,Technographics ,Software,Vertical Industry,Construction Software,Earthworks Software,,,Earthworks software
Account,Technographics ,Software,Vertical Industry,Construction Software,HVAC Software,,,HVAC software
Account,Technographics ,Software,Vertical Industry,Construction Software,Masonry Software,,,Masonry software
Account,Technographics ,Software,Vertical Industry,Construction Software,Other Construction Software,,,Construction software
Account,Technographics ,Software,Vertical Industry,Construction Software,Property Restoration Software,,,Property restoration
Account,Technographics ,Software,Vertical Industry,Construction Software,Roofing Software,,,Roofing software
Person,Demographics,Contact Info,,,,,,Contact Country
Person,Demographics,Contact Info,,,,,,Contact location City Details
Person,Demographics,Contact Info,,,,,,Contact location Country Code
Person,Demographics,Contact Info,,,,,,Contact location Region Code
Person,Demographics,Contact Info,,,,,,Contact location State Details
Person,Demographics,Contact Info,,,,,,Contact location Street Details
Person,Demographics,Contact Info,,,,,,Contact location Zip Code Details
Account,Technographics ,Software,Sales Tools,Sales Acceleration Software,Conversation Intelligence Software,,,AI-driven conversations
Person,Demographics,Contact Info,,,,,,Country Region
Account,Technographics ,Software,Sales Tools,Quote Management Software,CPQ Software,,,Configure price quote (CPQ)
Account,Firmographics,Performance,,,,,,Credit Rating
Person,Demographics,Identity,,,,,,Credit Score
Account,GTM & Customer Engagement,,,,,,,Culture Content
Person,Professional,,,,,,,Current Job
Account,Technographics ,Hardware,Security,Identity Management Software,Customer Identity and Access Management (CIAM) Software,,,Customer identity
Account,GTM & Customer Engagement,,,,,,,Customer Referral Program
Account,Technographics ,Hardware,Security,Web Security Software,Dark Web Monitoring Tools,,,Dark web monitoring
Account,Technographics ,Hardware,Storage,,,,,DAS
Account,Technographics ,Hardware,Security,Data Security Software,Data Center Security Solutions,,,Data center security
Account,Technographics ,Software,IT Infrastructure,Data Integration Tools,Cloud Data Integration Software,Big Data Integration Platforms,,Data integration
Account,Technographics ,Software,IT Infrastructure,Data Integration Tools,Cloud Data Integration Software,Cloud Migration Software,,Cloud migration tools
Account,Technographics ,Software,IT Infrastructure,Data Integration Tools,Cloud Data Integration Software,Embedded Integration Platforms,,Embedded integration
Account,Technographics ,Software,IT Infrastructure,Data Integration Tools,Cloud Data Integration Software,Enterprise Service Bus (ESB) Software,,Data integration
Account,Technographics ,Software,IT Infrastructure,Data Integration Tools,Cloud Data Integration Software,ETL Tools,,Extract
Account,Technographics ,Software,IT Infrastructure,Data Integration Tools,Cloud Data Integration Software,iPaaS Software,,Cloud integration
Account,Technographics ,Software,IT Infrastructure,Data Integration Tools,Cloud Data Integration Software,Reverse ETL Software,,Reverse ETL
Account,Technographics ,Software,IT Infrastructure,Data Integration Tools,Cloud Data Integration Software,Stream Analytics Software,,Real-time stream processing
Account,Technographics ,Software,IT Infrastructure,Data Integration Tools,E-Commerce Data Integration Software,,,E-commerce data integration
Account,Technographics ,Software,IT Infrastructure,Data Integration Tools,Electronic Data Interchange (EDI) Software,,,EDI
Account,Technographics ,Software,IT Infrastructure,Data Integration Tools,File Transfer Protocol (FTP) Software,,,FTP
Account,Technographics ,Software,IT Infrastructure,Data Integration Tools,Integration Brokerage Software,,,Integration brokerage
Account,Technographics ,Software,IT Infrastructure,Data Integration Tools,On-Premise Data Integration Software,,,On-premise data integration
Account,Technographics ,Hardware,Security,Data Security Software,Data Loss Prevention (DLP) Software,,,Data loss prevention
Account,Technographics ,Hardware,Security,Data Security Software,Data Masking Software,,,Data masking
Account,Technographics ,Software,IT Management,Data Recovery Software,Disaster Recovery as a Service (DRaaS) Solutions,,,DRaaS
Account,Technographics ,Software,IT Management,Data Recovery Software,Backup Software,Database Backup Software,,Database backup
Account,Technographics ,Software,IT Management,Data Recovery Software,Backup Software,Data Replication Software,,Data replication
Account,Technographics ,Software,IT Management,Data Recovery Software,Backup Software,Email Backup Software,,Email archiving
Account,Technographics ,Software,IT Management,Data Recovery Software,Backup Software,File Recovery Software,,File recovery
Account,Technographics ,Software,IT Management,Data Recovery Software,Backup Software,Hard Drive Cloning Software,,Disk cloning
Account,Technographics ,Software,IT Management,Data Recovery Software,Backup Software,Online Backup Software,,Cloud backup
Account,Technographics ,Software,IT Management,Data Recovery Software,Backup Software,PC Backup Software,,PC backup
Account,Technographics ,Software,IT Management,Data Recovery Software,Backup Software,SaaS Backup Software,,SaaS app backup
Account,Technographics ,Software,IT Management,Data Recovery Software,Backup Software,Server Backup Software,,Server backup
Account,Technographics ,Software,IT Management,Data Recovery Software,Disaster Recovery Software,,,Disaster recovery
Account,Technographics ,Software,IT Management,Data Recovery Software,Email Archiving Software,,,Email archiving
Account,Technographics ,Software,Analytics Tools & Software,Business Intelligence Software,Data Visualization Tools,,,Data visualization
Account,Technographics ,Hardware,Security,Data Security Software,Data-Centric Security Software,,,Data-centric security
Account,Technographics ,Hardware,Security,Data Security Software,Database Security Software,,,Database security
Account,Technographics ,Software,IT Infrastructure,Database Software,Relational Databases,,,Relational databases
Account,Technographics ,Software,IT Infrastructure,Database Software,NoSQL Databases,Document Databases,,Document storage
Account,Technographics ,Software,IT Infrastructure,Database Software,NoSQL Databases,Key Value Databases,,Key-value storage
Account,Technographics ,Software,IT Infrastructure,Database Software,NoSQL Databases,Object-Oriented Databases,,Object-based storage
Account,Technographics ,Software,IT Infrastructure,Database Software,NoSQL Databases,Other Non-Relational Databases Software,,NoSQL support
Account,Technographics ,Software,IT Infrastructure,Database Software,NoSQL Databases,RDF Databases,,RDF storage
Account,Technographics ,Software,IT Infrastructure,Database Software,NoSQL Databases,Wide Column Database Software,,Column-based storage
Account,Technographics ,Software,IT Infrastructure,Database Software,NoSQL Databases,XML Databases,,XML-based storage
Account,Technographics ,Software,IT Infrastructure,Database Software,Database Management Systems (DBMS),,,DBMS
Account,Technographics ,Software,IT Infrastructure,Database Software,Big Data Software,Big Data Analytics Software,,Big data analysis
Account,Technographics ,Software,IT Infrastructure,Database Software,Big Data Software,Big Data Processing And Distribution Systems,,Data distribution
Account,Technographics ,Software,IT Infrastructure,Database Software,Big Data Software,Event Stream Processing Software,,Real-time event processing
Account,Technographics ,Software,IT Infrastructure,Database Software,Database as a Service (DBaaS) Providers,,,DBaaS
Account,Technographics ,Software,IT Infrastructure,Database Software,Database Comparison Software,,,Database comparison
Account,Technographics ,Software,IT Infrastructure,Database Software,Desktop Database Software,,,Desktop databases
Account,Technographics ,Software,IT Infrastructure,Database Software,Real-time Analytic Database Software,,,Real-time analytics
Account,Technographics ,Software,IT Infrastructure,Database Software,Structured Data Archiving and Application Retirement Software,,,Data archiving
Account,Technographics ,Software,IT Infrastructure,Database Software,Time Series Databases,,,Time series databases
Account,Technographics ,Software,IT Infrastructure,Database Software,Vector Database Software,,,Vector databases
Account,Technographics ,Hardware,Security,Web Security Software,DDoS Protection Software,,,DDoS protection
Account,Technographics ,Hardware,Security,Identity Management Software,Decentralized Identity Solutions,,,Decentralized identity
Account,Technographics ,Hardware,Security,System Security Software,Deception Technology Software,,,Deception technology
Account,GTM & Customer Engagement,,,,,,,DEI Content
Account,GTM & Customer Engagement,,,,,,,Demo
Account,Technographics ,Software,Sales Tools,Presales Software,Demo Automation Software,,,Demo creation
Account,Firmographics,Identity,,,,,,Description
Account,Technographics ,Hardware,Computer,,,,,Desktop
Account,Technographics ,Software,Artificial Intelligence,Active Learning Tools Software,Conversational Intelligence Software,Bot Platforms Software,,Developer APIs
Account,GTM & Customer Engagement,,,,,,,Developer Portal
Person,Demographics,Device Info,,,,,,Device
Account,Technographics ,Software,Development,DevOps Software,Bug Tracking Software,,,Bug tracking
Account,Technographics ,Software,Development,DevOps Software,Application Release Orchestration (ARO) Tools,,,Application release orchestration
Account,Technographics ,Software,Development,DevOps Software,Automation Testing Tools,,,Automation testing
Account,Technographics ,Software,Development,DevOps Software,Batch Management Software,,,Batch processing
Account,Technographics ,Software,Development,DevOps Software,CI/CD Tools,Continuous Delivery Tools,,Automation of releases
Account,Technographics ,Software,Development,DevOps Software,CI/CD Tools,Continuous Integration Tools,,Code integration
Account,Technographics ,Software,Development,DevOps Software,CI/CD Tools,Build Automation Software,,Automated build processes
Account,Technographics ,Software,Development,DevOps Software,CI/CD Tools,Configuration Management Tools,,Configuration tracking
Account,Technographics ,Software,Development,DevOps Software,CI/CD Tools,Other Continuous Delivery Software,,Delivery pipelines
Account,Technographics ,Software,Development,DevOps Software,CI/CD Tools,Cloud Infrastructure Automation Software,,Infrastructure automation
Account,Technographics ,Software,Development,DevOps Software,Containerization Software,Container Engine Software,,Container deployment
Account,Technographics ,Software,Development,DevOps Software,Containerization Software,Container Management Software,,Container orchestration
Account,Technographics ,Software,Development,DevOps Software,Containerization Software,Container Monitoring Tools,,Container monitoring
Account,Technographics ,Software,Development,DevOps Software,Containerization Software,Container Networking Software,,Network configuration
Account,Technographics ,Software,Development,DevOps Software,Containerization Software,Container Orchestration Tools,,Automated orchestration
Account,Technographics ,Software,Development,DevOps Software,Containerization Software,Runtime Software,,Runtime monitoring
Account,Technographics ,Software,Development,DevOps Software,Database DevOps Software,,,DevOps for databases
Account,Technographics ,Software,Development,DevOps Software,DevOps Platforms,,,DevOps platforms
Account,Technographics ,Software,Development,DevOps Software,Source Code Management Software,Version Control Software,,Version history tracking
Account,Technographics ,Software,Development,DevOps Software,Source Code Management Software,Peer Code Review Software,,Peer reviews
Account,Technographics ,Software,Development,DevOps Software,Source Code Management Software,Version Control Clients,,Client version control
Account,Technographics ,Software,Development,DevOps Software,Source Code Management Software,Version Control Hosting Software,,Hosted version control
Account,Technographics ,Software,Development,DevOps Software,Value Stream Management Software,,,Value stream management
Account,Technographics ,Hardware,Security,System Security Software,Digital Forensics Software,,,Digital forensics
Account,Technographics ,Hardware,Security,System Security Software,Digital Risk Protection (DRP) Platforms,,,Digital risk protection
Account,Technographics ,Software,Sales Tools,Sales Acceleration Software,Digital Sales Room Software,,,Digital sales room
Account,GTM & Customer Engagement,,,,,,,Discord Community
Account,GTM & Customer Engagement,,,,,,,Discourse Community
Account,Technographics ,Hardware,Security,Risk Assessment Software,Disinformation Detection Tools,,,Disinformation detection
Account,Technographics ,Software,Supply Chain & Logistics,Distribution Software,3PL Software,,,3PL software
Account,Technographics ,Software,Supply Chain & Logistics,Distribution Software,Fleet Maintenance Software,,,Fleet maintenance
Account,Technographics ,Software,Supply Chain & Logistics,Distribution Software,Fleet Management Software,,,Fleet management
Account,Technographics ,Software,Supply Chain & Logistics,Distribution Software,Fleet Tracking Software,,,Fleet tracking
Account,Technographics ,Software,Supply Chain & Logistics,Distribution Software,Load Board Software,,,Load board software
Account,Technographics ,Software,Supply Chain & Logistics,Distribution Software,Picking Software,,,Picking software
Account,Technographics ,Software,Supply Chain & Logistics,Distribution Software,Route Planning Software,,,Route planning
Account,Technographics ,Software,Supply Chain & Logistics,Distribution Software,Transportation Management Systems (TMS),,,TMS
Account,Technographics ,Hardware,Security,Confidentiality Software,DMARC Software,,,DMARC
Account,Technographics ,Hardware,Security,Network Security Software,DNS Security Solutions,,,DNS security
Account,Firmographics,Identity,,,,,,Doing Business as
Account,GTM & Customer Engagement,,,,,,,Download/Install
Account,Technographics ,Software,Commerce,E-Commerce Software,Drop Shipping Software,,,Drop shipping
Account,Firmographics,Address,,,,,,DUNS
Account,Technographics ,Hardware,Security,DevSecOps Software,Dynamic Application Security Testing (DAST) Software,,,Dynamic testing
Account,GTM & Customer Engagement,,,,,,,E-Commerce
Account,Technographics ,Software,Commerce,E-Commerce Software,E-Commerce Analytics Software,,,E-commerce analytics
Account,Technographics ,Software,Commerce,E-Commerce Software,E-commerce Fraud Protection Software,,,Fraud protection
Account,Technographics ,Software,Commerce,E-Commerce Software,E-Commerce Personalization Software,,,Personalization
Account,Technographics ,Software,Commerce,E-Commerce Software,E-Commerce Platforms,,,E-commerce platforms
Account,Technographics ,Software,Commerce,E-Commerce Software,E-Commerce Search Software,,,E-commerce search
Account,Technographics ,Software,Commerce,E-Commerce Software,E-Commerce Tools,,,E-commerce tools
Account,Technographics ,Software,Commerce,E-Commerce Software,E-Merchandising Software,,,E-merchandising
Account,Technographics ,Software,Development,Editor Software,Text Editor Software,,,Text editing
Account,Technographics ,Software,Development,Editor Software,WYSIWYG Editors,,,WYSIWYG editors
Person,Professional,,,,,,,Education History
Person,Relevance Signals,Professional,,,,,,Education Milestones
Account,Technographics ,Software,Vertical Industry,Education Software,Learning Management Systems,,,Learning management systems
Account,Technographics ,Software,Vertical Industry,Education Software,Student Information Systems (SIS),K-12 Student Information Systems,,Student information management
Account,Technographics ,Software,Vertical Industry,Education Software,Classroom Management Software,,,Classroom management
Account,Technographics ,Software,Vertical Industry,Education Software,Assessment Software,,,Assessment software
Account,Technographics ,Software,Vertical Industry,Education Software,Study Tools,,,Study tools
Account,Technographics ,Software,Vertical Industry,Education Software,Language Learning Software,,,Language learning
Account,Technographics ,Software,Vertical Industry,Education Software,Online Course Providers,,,Online course providers
Account,Technographics ,Software,Vertical Industry,Education Software,School Management Software,,,School management software
Account,Technographics ,Software,Vertical Industry,Education Software,Special Education Software,,,Special education software
Account,Technographics ,Software,Vertical Industry,Education Software,Reference Management Software,,,Reference management
Account,Technographics ,Software,Vertical Industry,Education Software,Other Education Software,,,Education software
Account,Technographics ,Software,Vertical Industry,Education Software,Academic Advising Software,,,Academic advising
Account,Technographics ,Software,Vertical Industry,Education Software,Academic Scheduling Software,,,Academic scheduling
Account,Technographics ,Software,Vertical Industry,Education Software,Classroom Messaging Software,,,Classroom messaging
Account,Technographics ,Software,Vertical Industry,Education Software,Curriculum Management Software,,,Curriculum management
Account,Technographics ,Software,Vertical Industry,Education Software,Digital Learning Platforms,,,Digital learning platforms
Account,Technographics ,Software,Vertical Industry,Education Software,Education ERP Software,Education ERP Suites,,ERP for education
Account,Technographics ,Software,Vertical Industry,Education Software,Education ERP Software,Education Finance Software,,Finance software
Account,Technographics ,Software,Vertical Industry,Education Software,Education ERP Software,Education HR Software,,HR management
Account,Technographics ,Software,Vertical Industry,Education Software,Library Management Systems,,,Library management
Account,Technographics ,Software,Vertical Industry,Education Software,Online Learning Platforms,,,Online learning platforms
Account,Technographics ,Software,Vertical Industry,Education Software,Online Proctoring Software,,,Online proctoring
Account,Technographics ,Software,Vertical Industry,Education Software,School Transportation Software,,,School transportation
Account,Technographics ,Software,Vertical Industry,Education Software,Student Health Records Software,,,Student health records
Account,Technographics ,Software,Vertical Industry,Education Software,Technical Skills Development Software,,,Technical skills development
Account,Technographics ,Software,Vertical Industry,Education Software,Tutoring Software,,,Tutoring software
Account,Technographics ,Software,Vertical Industry,Education Software,Virtual Classroom Software,,,Virtual classroom
Account,Firmographics,Contact info,,,,,,Email Address
Account,Technographics ,Hardware,Security,Email Security Software,Email Encryption Software,,,Email encryption
Account,Technographics ,Software,Sales Tools,Sales Acceleration Software,Email Tracking Software,,,Email tracking
Account,Technographics ,Software,Analytics Tools & Software,Business Intelligence Software,Embedded Business Intelligence Software,,,Embedded BI
Account,Technographics ,Software,Commerce,Payment Software,Embedded Payments Software,,,Embedded payments
Account,Technographics ,Software,Collaboration & Productivity,Internal Communications Software,Employee Communications Software,,,Employee communication
Account,Technographics ,Software,Collaboration & Productivity,Team Collaboration Software,Employee Intranet Software,,,Intranet platforms
Account,Firmographics,Size,,,,,,Employee Range
Account,Technographics ,Hardware,Security,Confidentiality Software,Encryption Software,,,Encryption tools
Person,Relevance Signals,Personal,,,,,,End-of-Life Planning
Account,Technographics ,Hardware,Security,Endpoint Protection Software,Endpoint Detection & Response (EDR) Software,,,EDR software
Account,Technographics ,Hardware,Security,Endpoint Protection Software,Endpoint Management Software,,,Endpoint management
Account,Technographics ,Hardware,Security,Endpoint Protection Software,Endpoint Protection Suites,,,Endpoint protection suites
Account,GTM & Customer Engagement,,,,,,,Enterprise Offer
Account,Technographics ,Software,Collaboration & Productivity,Internal Communications Software,Enterprise Social Networking (ESN) Software,,,Enterprise social networking
Account,Technographics ,Software,ERP,"Environmental, Quality and Safety Management Software",Environmental Health and Safety Software,,,EHS software
Account,Technographics ,Software,ERP,"Environmental, Quality and Safety Management Software",Inspection Management Software,,,Inspection management
Account,Technographics ,Software,ERP,"Environmental, Quality and Safety Management Software",Occupational Health and Safety (OHS) Software,,,Occupational health
Account,Technographics ,Software,ERP,"Environmental, Quality and Safety Management Software",Quality Management Systems (QMS),,,Quality management systems
Account,Technographics ,Software,ERP,"Environmental, Quality and Safety Management Software",Specification Management Software,,,Specification management
Person,Demographics,Identity,,,,,,Ethnicity and Race
Account,GTM & Customer Engagement,,,,,,,Events
Account,Technographics ,Hardware,Security,Cloud Security Software,Extended Detection and Response (XDR) Platforms,,,Extended detection
Account,Firmographics,Social,,,,,,Facebook ID
Person,Demographics,Social,,,,,,Facebook ID of contact
Person,Relevance Signals,Personal,,,,,,Family Changes
Person,Relevance Signals,Personal,,,,,,Financial Milestones
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Banking as a Service (BaaS) Software,,,Banking as a Service
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Brokerage Trading Platforms,,,Brokerage trading
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Construction Loan Management Software,,,Construction loan management
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Core Banking Software,,,Core banking software
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Debt Management Software,,,Debt management
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Digital Banking Platforms,,,Digital banking
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Digital Customer Onboarding Software,,,Digital onboarding
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Digital Mortgage Closing Software,,,Digital mortgage closing
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Financial Analytics Software,,,Financial analytics
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Financial Data APIs,,,Financial data APIs
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Financial Predictive Analytics Software,,,Financial predictive analytics
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Financial Research Software,,,Financial research
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Financial Risk Management Software,,,Financial risk management
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Financial Services CRM Software,,,Financial services CRM
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Fixed Income Pricing Data Software,,,Fixed income pricing
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Insurance Software,Health Insurance Software,,Insurance policy management
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Insurance Software,Insurance Agency Management Systems,,Agency management
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Insurance Software,Insurance Analytics Software,,Insurance analytics
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Insurance Software,Insurance Billing Software,,Billing software
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Insurance Software,Insurance Claims Management Software,,Claims management
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Insurance Software,Insurance Compliance Software,,Insurance compliance
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Insurance Software,Insurance Policy Administration Systems,,Policy administration
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Insurance Software,Insurance Suites Software,,Insurance suites
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Insurance Software,Life & Health Insurance Agency Management Software,,Agency management
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Insurance Software,Life Insurance Policy Administration Systems,,Life insurance policies
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Insurance Software,Other Insurance Software,,Insurance software
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Insurance Software,Property & Casualty Insurance Agency Management Software,,Agency management
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Insurance Software,Property & Casualty Policy Administration Systems,,Underwriting tools
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Insurance Software,Underwriting & Rating Software,,Investor relationship tools
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Investment Accounting Software,,,Investment accounting
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Investor Relations Software,Investor Relationship Management Software,,IR website builder
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Investor Relations Software,Investor Relations (IR) Website Builder Software,,Investor reporting
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Investor Relations Software,Investor Reporting Software,,Loan pricing
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Loan Software,Loan Pricing Software,,Loan servicing
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Loan Software,Loan Servicing Software,,CRM software
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Loan Software,Mortgage CRM Software,,Home care management
Account,Technographics ,Software,Vertical Industry,Financial Services Software,M&A Software,,,M&A software
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Mobile Banking Software,,,Mobile banking
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Mortgage Point of Sale (POS) Software,,,Mortgage POS
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Other Finance & Insurance Software,,,Finance & insurance software
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Robo-Advisory Software,,,Robo-advisory
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Tax Practice Management Software,,,Tax practice management
Account,Technographics ,Software,Vertical Industry,Financial Services Software,Venture Capital Management Software,,,Venture capital management
Account,Technographics ,Hardware,Security,Network Security Software,Firewall Software,,,Firewall management
Person,Demographics,Name,,,,,,First Name
Account,Technographics ,Software,Vertical Industry,Fitness Software,Gym Management Software,,,Gym management
Account,Technographics ,Software,Vertical Industry,Fitness Software,Martial Arts Software,,,Martial arts software
Account,Technographics ,Software,Vertical Industry,Fitness Software,Other Gym Software,,,Gym software
Account,Technographics ,Software,Vertical Industry,Fitness Software,Personal Training Software,,,Personal training software
Account,Technographics ,Software,Vertical Industry,Fitness Software,Studio Management Software,,,Studio management software
Account,Technographics ,Software,Vertical Industry,Fitness Software,Swim Club Management Software,,,Swim club management
Account,Technographics ,Software,B2B Marketplaces,On-Demand Delivery Software,Food Delivery Software,,,Food delivery
Account,Technographics ,Software,Vertical Industry,Food Software,Beverage Distribution Software,,,Beverage distribution
Account,Technographics ,Software,Vertical Industry,Food Software,Food Safety Management Software,,,Food safety management
Account,Technographics ,Software,Vertical Industry,Food Software,Foodservice Distribution Software,,,Foodservice distribution
Account,Technographics ,Software,Vertical Industry,Food Software,Foodservice Management Software,,,Foodservice management
Account,Technographics ,Software,Vertical Industry,Food Software,Food Traceability Software,,,Food traceability
Account,Technographics ,Software,Vertical Industry,Food Software,Other Food Software,,,Food software
Account,Technographics ,Hardware,Security,Web Security Software,Fraud Detection Software,,,Fraud detection
Account,GTM & Customer Engagement,,,,,,,Free Plan
Account,GTM & Customer Engagement,,,,,,,Free Trial
Account,Technographics ,Software,Collaboration & Productivity,Internal Communications Software,Frontline Worker Communication Platforms Software,,,Communication platforms
Account,Firmographics,Size,,,,,,Funding Stage
Account,Relevance Signals,Funding,,,,,,Funding: $100K to $1M
Account,Relevance Signals,Funding,,,,,,Funding: $100M+
Account,Relevance Signals,Funding,,,,,,Funding: $10M to $50M
Account,Relevance Signals,Funding,,,,,,Funding: $1M to $10M
Account,Relevance Signals,Funding,,,,,,Funding: $50M to $100M
Account,GTM & Customer Engagement,,,,,,,G2 Badge
Account,Technographics ,Software,Development,Game Development Software,Audio Engine Software,,,Audio engines
Account,Technographics ,Software,Development,Game Development Software,Game Engine Software,,,Game engines
Account,Technographics ,Software,Development,Game Development Software,Gaming Tools,,,Game development
Account,Technographics ,Software,Development,Game Development Software,Physics Engine Software,,,Physics engines
Person,Demographics,Identity,,,,,,Gender
Account,Technographics ,Software,CAD & PLM,CAD Software,General-Purpose CAD Software,,,CAD tools
Account,Technographics ,Software,Artificial Intelligence,Generative AI Software,Generative AI Infrastructure Software,,,AI infrastructure
Account,GTM & Customer Engagement,,,,,,,Generative AI Messaging
Account,Firmographics,Industry,,,,,,GICS Code
Account,Firmographics,Industry,,,,,,GICS Description
Account,Firmographics,Social,,,,,,GitHub ID
Person,Demographics,Social,,,,,,GitHub ID
Account,GTM & Customer Engagement,,,,,,,GitHub Page
Account,Technographics ,Software,Design,Graphic Design Software,Desktop Publishing Software,,,Desktop publishing
Account,Technographics ,Software,Design,Graphic Design Software,Drawing Software,,,Drawing software
Account,Technographics ,Software,Design,Graphic Design Software,Flipbook Software,,,Flipbook software
Account,Technographics ,Software,Design,Graphic Design Software,Vector Graphics Software,,,Vector graphics
Account,Technographics ,Software,B2B Marketplaces,On-Demand Delivery Software,Grocery Delivery Software,,,Grocery delivery
Account,GTM & Customer Engagement,,,,,,,Has Login
Account,GTM & Customer Engagement,,,,,,,Has Mobile App
Person,Relevance Signals,Personal,,,,,,Health and Wellness Events
Account,Technographics ,Software,Vertical Industry,Health Care Software,Ambulatory Software,Home Care Agency Management Software,,Hospice management
Account,Technographics ,Software,Vertical Industry,Health Care Software,Ambulatory Software,Hospice Software,,Mental health software
Account,Technographics ,Software,Vertical Industry,Health Care Software,Ambulatory Software,Mental Health Software,,Physical therapy software
Account,Technographics ,Software,Vertical Industry,Health Care Software,Ambulatory Software,Physical Therapy Software,,Radiology systems
Account,Technographics ,Software,Vertical Industry,Health Care Software,Ambulatory Software,Radiology Information Systems,,Bundled payment management
Account,Technographics ,Software,Vertical Industry,Health Care Software,Clinical Documentation Software,,,Clinical documentation
Account,Technographics ,Software,Vertical Industry,Health Care Software,Disease Management Software,,,Disease management
Account,Technographics ,Software,Vertical Industry,Health Care Software,EHR Software,,,EHR
Account,Technographics ,Software,Vertical Industry,Health Care Software,E-Prescribing Software,,,E-prescribing
Account,Technographics ,Software,Vertical Industry,Health Care Software,Healthcare Learning Management Systems (LMS),,,Healthcare LMS
Account,Technographics ,Software,Vertical Industry,Health Care Software,Health Care Operations Software,Bundled Pay Management Software,,Clinical decision support
Account,Technographics ,Software,Vertical Industry,Health Care Software,Health Care Operations Software,Clinical Decision Support,,Healthcare analytics
Account,Technographics ,Software,Vertical Industry,Health Care Software,Health Care Operations Software,Healthcare Analytics Software,,Claims management
Account,Technographics ,Software,Vertical Industry,Health Care Software,Health Care Operations Software,Healthcare Claims Management Software,,Commercial intelligence
Account,Technographics ,Software,Vertical Industry,Health Care Software,Health Care Operations Software,Healthcare Commercial Intelligence Software,,Market analysis
Account,Technographics ,Software,Vertical Industry,Health Care Software,Health Care Operations Software,Healthcare Compliance Software,,Compliance tracking
Account,Technographics ,Software,Vertical Industry,Health Care Software,Health Care Operations Software,Health Care Credentialing Software,,Credential verification
Account,Technographics ,Software,Vertical Industry,Health Care Software,Health Care Operations Software,Healthcare HR Software,,Employee management
Account,Technographics ,Software,Vertical Industry,Health Care Software,Health Care Operations Software,Healthcare Integration Engines,,Data integration
Account,Technographics ,Software,Vertical Industry,Health Care Software,Health Care Operations Software,Healthcare Payer Care Management Workflow Applications Software,,Care management workflows
Account,Technographics ,Software,Vertical Industry,Health Care Software,Health Care Operations Software,Core Administrative Processing Systems Software,,Claims processing
Account,Technographics ,Software,Vertical Industry,Health Care Software,Health Care Operations Software,Healthcare Risk Management Software,,Risk assessments
Account,Technographics ,Software,Vertical Industry,Health Care Software,Health Care Operations Software,Healthcare Supply Chain Software,,Inventory tracking
Account,Technographics ,Software,Vertical Industry,Health Care Software,Health Care Operations Software,Medical Billing Software,,Billing automation
Account,Technographics ,Software,Vertical Industry,Health Care Software,Health Care Operations Software,Medical Coding Software,,Medical coding standards
Account,Technographics ,Software,Vertical Industry,Health Care Software,Health Care Operations Software,Medical Staff Scheduling Software,,Staff scheduling
Account,Technographics ,Software,Vertical Industry,Health Care Software,Health Care Operations Software,Other Health Care Operations Software,,Operations tracking
Account,Technographics ,Software,Vertical Industry,Health Care Software,Health Care Operations Software,Prior Authorization Software,,Authorization tracking
Account,Technographics ,Software,Vertical Industry,Health Care Software,Health Care Operations Software,Referral Management Software,,Referral tracking
Account,Technographics ,Software,Vertical Industry,Health Care Software,Health Care Operations Software,Revenue Cycle Management Software,,Revenue tracking
Account,Technographics ,Software,Vertical Industry,Health Care Software,Health Care Operations Software,Utilization Management Software,,Utilization tracking
Account,Technographics ,Software,Vertical Industry,Health Care Software,HIPAA Compliant Messaging Software,,,HIPAA messaging
Account,Technographics ,Software,Vertical Industry,Health Care Software,Medical 3D Visualization Software,,,3D visualization
Account,Technographics ,Software,Vertical Industry,Health Care Software,Medical IoT Software,,,Medical IoT
Account,Technographics ,Software,Vertical Industry,Health Care Software,Medical Lab Software,,,Medical lab software
Account,Technographics ,Software,Vertical Industry,Health Care Software,Medical Practice Management Software,,,Medical practice management
Account,Technographics ,Software,Vertical Industry,Health Care Software,Medical Simulation Software,,,Medical simulation
Account,Technographics ,Software,Vertical Industry,Health Care Software,Medical Transcription Software,,,Medical transcription
Account,Technographics ,Software,Vertical Industry,Health Care Software,Neurodiversity Cognitive Assessment Software,,,Neurodiversity
Account,Technographics ,Software,Vertical Industry,Health Care Software,Nutritionist Software,,,Nutritionist software
Account,Technographics ,Software,Vertical Industry,Health Care Software,Other Health Care Software,,,Healthcare software
Account,Technographics ,Software,Vertical Industry,Health Care Software,Patient Experience Software,Other Patient Experience Software,,Patient feedback
Account,Technographics ,Software,Vertical Industry,Health Care Software,Patient Experience Software,Patient Case Management Software,,Case management
Account,Technographics ,Software,Vertical Industry,Health Care Software,Patient Experience Software,Patient Engagement Software,,Patient communication
Account,Technographics ,Software,Vertical Industry,Health Care Software,Patient Experience Software,Patient Intake Software,,Patient intake automation
Account,Technographics ,Software,Vertical Industry,Health Care Software,Patient Experience Software,Patient Relationship Management (PRM) Software,,PRM software
Account,Technographics ,Software,Vertical Industry,Health Care Software,Patient Experience Software,Patient Scheduling Software,,Scheduling software
Account,Technographics ,Software,Vertical Industry,Health Care Software,Patient Identity Resolution Software,,,Patient identity resolution
Account,Technographics ,Software,Vertical Industry,Health Care Software,Pharmacy Software,Medication Dispensing Software,,Medication tracking
Account,Technographics ,Software,Vertical Industry,Health Care Software,Pharmacy Software,Other Pharmacy Software,,Pharmacy management
Account,Technographics ,Software,Vertical Industry,Health Care Software,Pharmacy Software,Pharmaceutical Distribution Software,,Pharmaceutical distribution
Account,Technographics ,Software,Vertical Industry,Health Care Software,Pharmacy Software,Pharmacy Inventory Management Software,,Inventory management
Account,Technographics ,Software,Vertical Industry,Health Care Software,Pharmacy Software,Pharmacy Management Systems,,Pharmacy operations
Account,Technographics ,Software,Vertical Industry,Health Care Software,Pharmacy Software,Pharmacy POS Systems,,POS systems
Account,Technographics ,Software,Vertical Industry,Health Care Software,Population Health Management Software,,,Population health management
Account,Technographics ,Software,Vertical Industry,Health Care Software,Provider Data Management (PDM) Software,,,Provider data management
Account,Technographics ,Software,Vertical Industry,Health Care Software,Specialty Practice Management Software,Chiropractic Software,,Chiropractic management
Account,Technographics ,Software,Vertical Industry,Health Care Software,Specialty Practice Management Software,Dental Software,Dental Imaging Software,Dental management
Account,Technographics ,Software,Vertical Industry,Health Care Software,Specialty Practice Management Software,Dental Software,Dental Practice Management Software,Dental management
Account,Technographics ,Software,Vertical Industry,Health Care Software,Specialty Practice Management Software,Dental Software,Other Dental Software,Dental records
Account,Technographics ,Software,Vertical Industry,Health Care Software,Specialty Practice Management Software,Medical Spa Software,,Spa management
Account,Technographics ,Software,Vertical Industry,Health Care Software,Specialty Practice Management Software,Optometry Software,,Optometry practice management
Account,Technographics ,Software,Vertical Industry,Health Care Software,Specialty Practice Management Software,Other Specialty Practice Management Software,,Specialty practice management
Account,Technographics ,Software,Vertical Industry,Health Care Software,Telemedicine Software,,,Telemedicine
Account,Technographics ,Software,Vertical Industry,Health Care Software,Value-Based Performance Management Analytics Software,,,Value-based performance
Account,Technographics ,Software,Vertical Industry,Health Care Software,Vendor-Neutral Archives (VNA) Software,,,Vendor-neutral archives
Person,Professional,,,,,,,Highest Education
Account,Relevance Signals,Hiring,,,,,,Hiring 2-5 Software Engineering Roles
Account,Relevance Signals,Hiring,,,,,,Hiring 6+ Software Engineering Roles
Account,Relevance Signals,Hiring,,,,,,Hiring ABM
Account,Relevance Signals,Hiring,,,,,,Hiring AE/AM
Account,Relevance Signals,Hiring,,,,,,Hiring Affiliate Marketing
Account,Relevance Signals,Hiring,,,,,,Hiring Artificial Intelligence
Account,Relevance Signals,Hiring,,,,,,Hiring Brand/Comms
Account,Relevance Signals,Hiring,,,,,,Hiring Business Operations
Account,Relevance Signals,Hiring,,,,,,Hiring CFD or CAE
Account,Relevance Signals,Hiring,,,,,,Hiring Chief of Staff
Account,Relevance Signals,Hiring,,,,,,Hiring CISO
Account,Relevance Signals,Hiring,,,,,,Hiring Community
Account,Relevance Signals,Hiring,,,,,,Hiring Comp & Benefits
Account,Relevance Signals,Hiring,,,,,,Hiring Compliance or GRC
Account,Relevance Signals,Hiring,,,,,,Hiring Consumer Insights
Account,Relevance Signals,Hiring,,,,,,Hiring Content Marketing
Account,Relevance Signals,Hiring,,,,,,Hiring Copywriter
Account,Relevance Signals,Hiring,,,,,,Hiring CS Leader
Account,Relevance Signals,Hiring,,,,,,Hiring Customer Analytics
Account,Relevance Signals,Hiring,,,,,,Hiring Customer Experience
Account,Relevance Signals,Hiring,,,,,,Hiring Customer Operations
Account,Relevance Signals,Hiring,,,,,,Hiring Customer Success
Account,Relevance Signals,Hiring,,,,,,Hiring Data Governance
Account,Relevance Signals,Hiring,,,,,,Hiring Data Leader
Account,Relevance Signals,Hiring,,,,,,Hiring Data Science
Account,Relevance Signals,Hiring,,,,,,Hiring Data Team
Account,Relevance Signals,Hiring,,,,,,Hiring DEI
Account,Relevance Signals,Hiring,,,,,,Hiring Demand Gen
Account,Relevance Signals,Hiring,,,,,,Hiring Design
Account,Relevance Signals,Hiring,,,,,,Hiring Design Leader
Account,Relevance Signals,Hiring,,,,,,Hiring Dev Experience
Account,Relevance Signals,Hiring,,,,,,Hiring Dev Ops
Account,Relevance Signals,Hiring,,,,,,Hiring Digital Marketing
Account,Relevance Signals,Hiring,,,,,,Hiring E-Commerce
Account,Relevance Signals,Hiring,,,,,,Hiring Engineering
Account,Relevance Signals,Hiring,,,,,,Hiring Engineering Leader
Account,Relevance Signals,Hiring,,,,,,Hiring Engineering Management
Account,Relevance Signals,Hiring,,,,,,Hiring Enterprise
Account,Relevance Signals,Hiring,,,,,,Hiring Event Marketing
Account,Relevance Signals,Hiring,,,,,,Hiring Exec/Admin Assistant
Account,Relevance Signals,Hiring,,,,,,Hiring Field Marketing
Account,Relevance Signals,Hiring,,,,,,Hiring Field Sales
Account,Relevance Signals,Hiring,,,,,,Hiring Field Support
Account,Relevance Signals,Hiring,,,,,,Hiring Finance
Account,Relevance Signals,Hiring,,,,,,Hiring Finance Leader
Account,Relevance Signals,Hiring,,,,,,Hiring Growth
Account,Relevance Signals,Hiring,,,,,,Hiring HR
Account,Relevance Signals,Hiring,,,,,,Hiring HR Leader
Account,Relevance Signals,Hiring,,,,,,Hiring Hybrid Roles
Account,Relevance Signals,Hiring,,,,,,Hiring Integrations Engineer
Account,Relevance Signals,Hiring,,,,,,Hiring IT
Account,Relevance Signals,Hiring,,,,,,Hiring L&D
Account,Relevance Signals,Hiring,,,,,,Hiring Legal
Account,Relevance Signals,Hiring,,,,,,Hiring Machine Learning
Account,Relevance Signals,Hiring,,,,,,Hiring Marketing
Account,Relevance Signals,Hiring,,,,,,Hiring Marketing Leader
Account,Relevance Signals,Hiring,,,,,,Hiring Marketing Ops
Account,Relevance Signals,Hiring,,,,,,Hiring Mobile Engineering
Account,Relevance Signals,Hiring,,,,,,Hiring Omnichannel Marketing
Account,Relevance Signals,Hiring,,,,,,Hiring Partnership
Account,Relevance Signals,Hiring,,,,,,Hiring Privacy
Account,Relevance Signals,Hiring,,,,,,Hiring Product
Account,Relevance Signals,Hiring,,,,,,Hiring Product Design
Account,Relevance Signals,Hiring,,,,,,Hiring Product Leader
Account,Relevance Signals,Hiring,,,,,,Hiring Product Led
Account,Relevance Signals,Hiring,,,,,,Hiring Product Management
Account,Relevance Signals,Hiring,,,,,,Hiring Product Marketing
Account,Relevance Signals,Hiring,,,,,,Hiring Product Ops
Account,Relevance Signals,Hiring,,,,,,Hiring Program Management
Account,Relevance Signals,Hiring,,,,,,Hiring QA
Account,Relevance Signals,Hiring,,,,,,Hiring Recruiters
Account,Relevance Signals,Hiring,,,,,,Hiring Recruiting Operations
Account,Relevance Signals,Hiring,,,,,,Hiring Remote Roles
Account,Relevance Signals,Hiring,,,,,,Hiring Research Ops
Account,Relevance Signals,Hiring,,,,,,Hiring Rev/Sales Ops
Account,Relevance Signals,Hiring,,,,,,Hiring Sales
Account,Relevance Signals,Hiring,,,,,,Hiring Sales Enablement
Account,Relevance Signals,Hiring,,,,,,Hiring Sales Leader
Account,Relevance Signals,Hiring,,,,,,Hiring Sales/Solutions Engineering
Account,Relevance Signals,Hiring,,,,,,Hiring SDR/BDR
Account,Relevance Signals,Hiring,,,,,,Hiring Security
Account,Relevance Signals,Hiring,,,,,,Hiring Security Engineering
Account,Relevance Signals,Hiring,,,,,,Hiring Software Engineering Intern
Account,Relevance Signals,Hiring,,,,,,Hiring Solutions Engineering
Account,Relevance Signals,Hiring,,,,,,Hiring Support
Account,Relevance Signals,Hiring,,,,,,Hiring Support Operations
Account,Relevance Signals,Hiring,,,,,,Hiring Sustainability Roles
Account,Relevance Signals,Hiring,,,,,,Hiring Technical PM
Account,Relevance Signals,Hiring,,,,,,Hiring Technical Recruiters
Account,Relevance Signals,Hiring,,,,,,Hiring Workforce Management
Person,Relevance Signals,Personal,,,,,,Home-related Events
Account,Technographics ,Software,Vertical Industry,Hospitality Software,Hotel Software,Catering Software,,Catering management
Account,Technographics ,Software,Vertical Industry,Hospitality Software,Hotel Software,Channel Management Software,,Channel management
Account,Technographics ,Software,Vertical Industry,Hospitality Software,Hotel Software,Guest Messaging Software,,Guest messaging
Account,Technographics ,Software,Vertical Industry,Hospitality Software,Hotel Software,Hotel Revenue Management Systems (RMS),,Revenue management
Account,Technographics ,Software,Vertical Industry,Hospitality Software,Other Hospitality Software,,,Hospitality software
Account,Technographics ,Software,Vertical Industry,Hospitality Software,Reservation Software,Hotel Reservations Software,,Reservations software
Account,Technographics ,Software,Vertical Industry,Hospitality Software,Reservation Software,Other Reservations Software,,Reservation systems
Account,Technographics ,Software,Vertical Industry,Hospitality Software,Reservation Software,Restaurant Reservations Software,,Restaurant reservations
Account,Technographics ,Software,Vertical Industry,Hospitality Software,Restaurant Software,Cloud Kitchen Management Software,,Kitchen management
Account,Technographics ,Software,Vertical Industry,Hospitality Software,Restaurant Software,Restaurant Business Intelligence & Analytics Software,,Restaurant analytics
Account,Technographics ,Software,Vertical Industry,Hospitality Software,Restaurant Software,Restaurant Inventory Management Software,,Inventory tracking
Account,Technographics ,Software,Vertical Industry,Hospitality Software,Restaurant Software,Restaurant Management Software,,Restaurant management
Account,Technographics ,Software,Vertical Industry,Hospitality Software,Restaurant Software,Restaurant Scheduling Software,,Shift scheduling
Account,Technographics ,Software,Vertical Industry,Hospitality Software,Restaurant Software,Tip Distribution Software,,Tip tracking
Account,GTM & Customer Engagement,,,,,,,Hybrid Workplace
Account,Technographics ,Hardware,Security,Identity Management Software,Identity and Access Management (IAM) Software,,,Identity management
Account,Technographics ,Software,Artificial Intelligence,Deep Learning Software,Image Recognition Software,,,Image classification
Account,Technographics ,Hardware,Security,System Security Software,Incident Response Software,,,Incident response automation
Person,Demographics,Identity,,,,,,Income Group
Account,Technographics ,Software,AR/VR,Augmented Reality Software,Industrial AR Platforms,,,Industrial AR
Account,Technographics ,Hardware,Security,User Threat Prevention Software,Insider Threat Management (ITM) Software,,,Insider threat detection
Account,Firmographics,Social,,,,,,Instagram ID
Person,Demographics,Social,,,,,,Instagram ID of contact
Account,Technographics ,Software,Commerce,Payment Software,Installment Payment and Buy Now Pay Later (BNPL) Software,,,BNPL
Account,Technographics ,Software,Development,Integrated Development Environments (IDE),C/C++ Integrated Development Environments (IDE),,,C/C++ IDEs
Account,Technographics ,Software,Development,Integrated Development Environments (IDE),Java Integrated Development Environments (IDE),,,Java IDEs
Account,Technographics ,Software,Development,Integrated Development Environments (IDE),.NET Integrated Development Environments (IDE),,,.NET IDEs
Account,Technographics ,Software,Development,Integrated Development Environments (IDE),Other Integrated Development Environments (IDE),,,Custom IDEs
Account,Technographics ,Software,Development,Integrated Development Environments (IDE),PHP Integrated Development Environments (IDE),,,PHP development
Account,Technographics ,Software,Development,Integrated Development Environments (IDE),Python Integrated Development Environments (IDE),,,Python IDEs
Account,Technographics ,Software,Development,Integrated Development Environments (IDE),SQL Integrated Development Environments (IDE) Software,,,SQL IDEs
Account,GTM & Customer Engagement,,,,,,,Integrations
Account,Technographics ,Hardware,Security,Email Security Software,Intelligent Email Protection Software,,,AI-driven email protection
Account,Technographics ,Hardware,Security,DevSecOps Software,Interactive Application Security Testing (IAST) Software,,,Interactive testing
Account,Technographics ,Hardware,Security,Network Security Software,Intrusion Detection and Prevention Systems (IDPS),,,Intrusion detection
Account,Technographics ,Software,Supply Chain & Logistics,Inventory Management Software,Warehouse Management Software,,,Warehouse management
Account,Technographics ,Software,Supply Chain & Logistics,Inventory Management Software,Barcode Software,,,Barcode software
Account,Technographics ,Software,Supply Chain & Logistics,Inventory Management Software,Inventory Control Software,,,Inventory control
Account,Technographics ,Software,Supply Chain & Logistics,Inventory Management Software,Label Printing Software,,,Label printing
Account,Technographics ,Software,Supply Chain & Logistics,Inventory Management Software,RFID Software,,,RFID tracking
Account,Technographics ,Hardware,Security,System Security Software,IoT Security Solutions,,,IoT security
Account,Firmographics,Identity,,,,,,IP
Person,Demographics,Device Info,,,,,,IP
Account,Technographics ,Hardware,Security,Risk Assessment Software,IT Risk Management Software,,,IT risk management
Person,Professional,,,,,,,Job Function
Person,Professional,,,,,,,Job History
Person,Professional,,,,,,,Job Level
Person,Professional,,,,,,,Job Role
Person,Professional,,,,,,,Job Title
Account,Relevance Signals,Hiring,,,,,,Jobs mention AB Testing
Account,Relevance Signals,Hiring,,,,,,Jobs mention Auth
Account,Relevance Signals,Hiring,,,,,,Jobs mention CCPA
Account,Relevance Signals,Hiring,,,,,,Jobs Mention CFD or CAE
Account,Relevance Signals,Hiring,,,,,,Jobs mention Cloud Migration
Account,Relevance Signals,Hiring,,,,,,Jobs mention Cold Calling
Account,Relevance Signals,Hiring,,,,,,Jobs mention Contractor
Account,Relevance Signals,Hiring,,,,,,Jobs mention DEI
Account,Relevance Signals,Hiring,,,,,,Jobs mention Digital Transformation
Account,Relevance Signals,Hiring,,,,,,Jobs mention Employee Travel
Account,Relevance Signals,Hiring,,,,,,Jobs mention Equity Comp
Account,Relevance Signals,Hiring,,,,,,Jobs mention GDPR
Account,Relevance Signals,Hiring,,,,,,Jobs mention Health Stipend
Account,Relevance Signals,Hiring,,,,,,Jobs mention HIPAA
Account,Relevance Signals,Hiring,,,,,,Jobs mention HITRUST
Account,Relevance Signals,Hiring,,,,,,Jobs mention International Accounting
Account,Relevance Signals,Hiring,,,,,,Jobs mention ISO 27001
Account,Relevance Signals,Hiring,,,,,,Jobs mention L&D
Account,Relevance Signals,Hiring,,,,,,Jobs mention Mobile
Account,Relevance Signals,Hiring,,,,,,Jobs mention NIST
Account,Relevance Signals,Hiring,,,,,,Jobs mention Pay Equity
Account,Relevance Signals,Hiring,,,,,,Jobs mention PCI
Account,Relevance Signals,Hiring,,,,,,Jobs mention Product Led
Account,Relevance Signals,Hiring,,,,,,Jobs mention Qualitative Research
Account,Relevance Signals,Hiring,,,,,,Jobs mention RBAC/ABAC
Account,Relevance Signals,Hiring,,,,,,Jobs mention Retail Channel Sales
Account,Relevance Signals,Hiring,,,,,,Jobs mention SOC2
Account,Relevance Signals,Hiring,,,,,,Jobs mention User Research
Account,Relevance Signals,Hiring,,,,,,Jobs mention Vulnerability Management
Account,Relevance Signals,Hiring,,,,,,Jobs mention Workforce Management
Account,Firmographics,Identity,,,,,,Keywords
Account,Technographics ,Software,Content Management,Knowledge Management Software,Knowledge Base Software,,,Knowledge base
Account,Technographics ,Software,Content Management,Knowledge Management Software,Q&A Platforms,,,Q&A platforms
Account,Technographics ,Software,Content Management,Knowledge Management Software,Standard Operating Procedures Software,,,SOP software
Account,Technographics ,Software,Vertical Industry,Laboratory Software,Electronic Lab Notebook (ELN) Software,,,ELN software
Account,Technographics ,Software,Vertical Industry,Laboratory Software,Lab Inventory Management Software,,,Lab inventory management
Account,Technographics ,Software,Vertical Industry,Laboratory Software,LIMS Software,,,LIMS
Account,Technographics ,Software,Vertical Industry,Laboratory Software,Other Laboratory Software,,,Laboratory software
Account,Technographics ,Software,Vertical Industry,Laboratory Software,Scientific Data Management Systems (SDMS),,,SDMS
Person,Demographics,Identity,,,,,,Language
Account,Technographics ,Hardware,Mobile Devices,,,,,Laptop
Account,Technographics ,Software,Artificial Intelligence,Generative AI Software,Large Language Models (LLMs) Software,,,Language models
Account,Relevance Signals,Funding,,,,,,Last Funding: 0-3 Mos
Account,Relevance Signals,Funding,,,,,,Last Funding: 13 to 24 Mos
Account,Relevance Signals,Funding,,,,,,Last Funding: 25+ Mos
Account,Relevance Signals,Funding,,,,,,Last Funding: 4 to 12 Mos
Person,Demographics,Name,,,,,,Last Name
Account,Firmographics,Identity,,,,,,Legal name
Account,Technographics ,Software,Vertical Industry,Legal Software,AI Legal Assistant Software,,,AI legal assistant
Account,Technographics ,Software,Vertical Industry,Legal Software,eDiscovery Software,,,eDiscovery
Account,Technographics ,Software,Vertical Industry,Legal Software,E-Filing Platforms,,,E-filing
Account,Technographics ,Software,Vertical Industry,Legal Software,E-Notary Software,,,E-notary
Account,Technographics ,Software,Vertical Industry,Legal Software,Enterprise Legal Management (ELM) Software,,,ELM
Account,Technographics ,Software,Vertical Industry,Legal Software,Immigration Software,,,Immigration software
Account,Technographics ,Software,Vertical Industry,Legal Software,Intellectual Property Management Software,,,Intellectual property management
Account,Technographics ,Software,Vertical Industry,Legal Software,Legal Billing Software,,,Legal billing
Account,Technographics ,Software,Vertical Industry,Legal Software,Legal Case Management Software,,,Legal case management
Account,Technographics ,Software,Vertical Industry,Legal Software,Legal Document Drafting Software,,,Legal document drafting
Account,Technographics ,Software,Vertical Industry,Legal Software,Legal Document Management Software,,,Legal document management
Account,Technographics ,Software,Vertical Industry,Legal Software,Legal Hold Software,,,Legal hold
Account,Technographics ,Software,Vertical Industry,Legal Software,Legal Practice Management Software,,,Legal practice management
Account,Technographics ,Software,Vertical Industry,Legal Software,Legal Transaction Management Software,,,Legal transaction management
Account,Technographics ,Software,Vertical Industry,Legal Software,Other Legal Software,,,Legal software
Account,Technographics ,Software,Vertical Industry,Legal Software,Patent Research Software,,,Patent research
Account,Technographics ,Software,Vertical Industry,Legal Software,Social Discovery Software,,,Social discovery
Person,Relevance Signals,Personal,,,,,,Legal Status Changes
Account,Firmographics,Company Structure,,,,,,Legal Structure
Account,GTM & Customer Engagement,,,,,,,LI Followers 1-50
Account,GTM & Customer Engagement,,,,,,,LI Followers 1001-5000
Account,GTM & Customer Engagement,,,,,,,LI Followers 501-1000
Account,GTM & Customer Engagement,,,,,,,LI Followers 51-500
Account,Technographics ,Software,Vertical Industry,Life Sciences Software,Clinical Research Software,Clinical Trial Management Systems,,Trial management
Account,Technographics ,Software,Vertical Industry,Life Sciences Software,Clinical Research Software,Electronic Data Capture (EDC) Software,,Data capture
Account,Technographics ,Software,Vertical Industry,Life Sciences Software,Clinical Research Software,Electronic Trial Master File (eTMF) Software,,Document management
Account,Technographics ,Software,Vertical Industry,Life Sciences Software,Drug Discovery Software,,,Drug discovery
Account,Technographics ,Software,Vertical Industry,Life Sciences Software,Medical Quality Management Systems (QMS),,,Medical QMS
Account,Technographics ,Software,Vertical Industry,Life Sciences Software,Other Life Sciences Software,,,Life sciences software
Account,Technographics ,Software,Vertical Industry,Life Sciences Software,Pharma and Biotech Software,,,Pharma and biotech
Account,Technographics ,Software,Vertical Industry,Life Sciences Software,Regulatory Information Management (RIM) Systems,,,Regulatory information management
Person,Relevance Signals,Personal,,,,,,Lifestyle Changes
Person,Demographics,Identity,,,,,,Lifestyle Segments
Account,GTM & Customer Engagement,,,,,,,LinkedIn Ads: 1-10
Account,GTM & Customer Engagement,,,,,,,LinkedIn Ads: 101+
Account,GTM & Customer Engagement,,,,,,,LinkedIn Ads: 11-100
Account,Firmographics,Social,,,,,,Linkedin ID
Person,Demographics,Social,,,,,,Linkedin ID of contact
Account,Firmographics,Industry,,,,,,LinkedIn Industry
Account,Technographics ,Software,Commerce,E-Commerce Software,Live Commerce Software,,,Live commerce
Account,Technographics ,Software,Content Management,Localization Software,Computer-Assisted Translation Software,,,Computer-assisted translation
Account,Technographics ,Software,Content Management,Localization Software,Machine Translation Software,,,Machine translation
Account,Technographics ,Software,Content Management,Localization Software,Other Translation Software,,,Translation software
Account,Technographics ,Software,Content Management,Localization Software,Website Translation Tools,,,Website translation
Account,Technographics ,Software,Analytics Tools & Software,Business Intelligence Software,Location Intelligence Software,,,Location intelligence
Account,Technographics ,Hardware,Security,DevSecOps Software,Log Analysis Software,,,Log analysis
Account,Firmographics,Address,,,,,,Main office relocation
Account,Technographics ,Hardware,Security,System Security Software,Managed Detection and Response (MDR) Software,,,Managed detection
Account,Technographics ,Software,Vertical Industry,Marine Software,Harbor Operations Software,,,Harbor operations
Account,Technographics ,Software,Vertical Industry,Marine Software,Marina Management Software,,,Marina management
Account,Technographics ,Software,Vertical Industry,Marine Software,Other Marine Software,,,Marine software
Account,Technographics ,Software,Vertical Industry,Marine Software,Terminal Operating Systems (TOS),,,TOS
Account,Technographics ,Software,Vertical Industry,Marine Software,Vessel Tracking Software,,,Vessel tracking
Account,Firmographics,Size,,,,,,Market Capitilization
Account,Technographics ,Software,Commerce,E-Commerce Software,Marketplace Software,,,Marketplace software
Account,Technographics ,Software,CAD & PLM,CAD Software,Mechanical Computer-aided Design (MCAD) Software,,,Mechanical design
Account,Technographics ,Software,CAD & PLM,CAD Software,MEP Software,,,MEP design
Account,Technographics ,Software,Commerce,E-Commerce Software,Merchant of Record Software,,,Merchant of record
Account,Technographics ,Hardware,Security,Network Security Software,Microsegmentation Software,,,Network segmentation
Person,Demographics,Name,,,,,,Middle Name
Account,Technographics ,Hardware,Mobile Devices,,,,,Mobile
Account,Technographics ,Hardware,Security,Data Security Software,Mobile Data Security Software,,,Mobile data security
Account,Technographics ,Software,Commerce,E-Commerce Software,Mobile E-Commerce Software,,,Mobile e-commerce
Account,Technographics ,Software,IT Infrastructure,Monitoring Software,Application Performance Monitoring (APM) Tools,,,APM tools
Account,Technographics ,Software,IT Infrastructure,Monitoring Software,Database Monitoring Tools,,,Database monitoring
Account,Technographics ,Software,IT Infrastructure,Monitoring Software,Enterprise Monitoring Software,,,Enterprise monitoring
Account,Technographics ,Software,IT Infrastructure,Monitoring Software,Hardware Monitoring Software,,,Hardware monitoring
Account,Technographics ,Software,IT Infrastructure,Monitoring Software,Network Monitoring Software,,,Network monitoring
Account,Technographics ,Software,IT Infrastructure,Monitoring Software,Observability Pipeline Software,,,Observability pipeline
Account,Technographics ,Software,IT Infrastructure,Monitoring Software,Other Monitoring Software,,,Monitoring tools
Account,Technographics ,Software,IT Infrastructure,Monitoring Software,Website Monitoring Software,,,Website monitoring
Account,Technographics ,Hardware,Security,Identity Management Software,Multi-Factor Authentication (MFA) Software,,,MFA software
Account,GTM & Customer Engagement,,,,,,,Multiple Integrations
Account,GTM & Customer Engagement,,,,,,,Multiple Markets
Account,GTM & Customer Engagement,,,,,,,Multiple Products
Account,Technographics ,Software,Vertical Industry,Museum Software,Collections Management Software,,,Collections management
Account,Technographics ,Software,Vertical Industry,Museum Software,Gallery Management Software,,,Gallery management
Account,Technographics ,Software,Vertical Industry,Museum Software,Museum Management Software,,,Museum management
Account,Firmographics,Industry,,,,,,NAICS Code
Account,Firmographics,Industry,,,,,,NAICS Description
Account,Technographics ,Hardware,Storage,,,,,NAS
Account,Technographics ,Software,Artificial Intelligence,Active Learning Tools Software,Conversational Intelligence Software,Chatbots Software,,Natural language
Account,Technographics ,Hardware,Security,Network Security Software,Network Access Control Software,,,Access control
Account,Technographics ,Hardware,Security,Network Security Software,Network Detection and Response (NDR) Software,,,Network detection
Account,Technographics ,Hardware,Security,Network Security Software,Network Sandboxing Software,,,Network sandboxing
Account,Technographics ,Hardware,Security,Network Security Software,Network Security Policy Management (NSPM) Software,,,Network security policy management
Account,Technographics ,Hardware,Security,Network Security Software,Network Traffic Analysis (NTA) Software,,,Network traffic analysis
Account,GTM & Customer Engagement,,,,,,,Newsletter
Account,Technographics ,Software,Vertical Industry,Nonprofit Software,Admission-Based Nonprofit Software,,,Admission-based nonprofit
Account,Technographics ,Software,Vertical Industry,Nonprofit Software,Donor Management Software,,,Donor management
Account,Technographics ,Software,Vertical Industry,Nonprofit Software,Donor Prospect Research Software,,,Donor prospect research
Account,Technographics ,Software,Vertical Industry,Nonprofit Software,Fundraising Software,,,Fundraising software
Account,Technographics ,Software,Vertical Industry,Nonprofit Software,Human Services Software,,,Human services software
Account,Technographics ,Software,Vertical Industry,Nonprofit Software,Nonprofit Accounting Software,,,Nonprofit accounting
Account,Technographics ,Software,Vertical Industry,Nonprofit Software,Nonprofit Payment Gateway Software,,,Nonprofit payment gateway
Account,Technographics ,Software,Vertical Industry,Nonprofit Software,Other Nonprofit Software,,,Nonprofit software
Account,Technographics ,Software,Vertical Industry,Nonprofit Software,Volunteer Management Software,,,Volunteer management
Account,Firmographics,Size,,,,,,Number of clients
Account,Firmographics,Size,,,,,,Number of locations
Account,Firmographics,Identity,,,,,,Offered Product & Service List
Account,Technographics ,Software,Vertical Industry,Oil and Gas Software,Exploration Software,,,Exploration software
Account,Technographics ,Software,Vertical Industry,Oil and Gas Software,Geology and Seismic Software,,,Geology software
Account,Technographics ,Software,Vertical Industry,Oil and Gas Software,Oil and Gas Back Office Software,,,Oil and gas back office
Account,Technographics ,Software,Vertical Industry,Oil and Gas Software,Oil and Gas Engineering Software,,,Oil and gas engineering
Account,Technographics ,Software,Vertical Industry,Oil and Gas Software,Oil and Gas Project Management Software,,,Oil and gas project management
Account,Technographics ,Software,Vertical Industry,Oil and Gas Software,Oil and Gas Simulation and Modeling Software,,,Oil and gas simulation
Account,Technographics ,Software,Vertical Industry,Oil and Gas Software,Oil and Gas Training Software,,,Oil and gas training
Account,Technographics ,Software,Vertical Industry,Oil and Gas Software,Oil Production Software,,,Oil production
Account,Technographics ,Software,Vertical Industry,Oil and Gas Software,Other Oil and Gas Software,,,Oil and gas software
Account,Technographics ,Software,B2B Marketplaces,On-Demand Delivery Software,On-Demand Catering Software,,,On-demand catering
Account,Technographics ,Software,Commerce,E-Commerce Software,Online Marketplace Optimization Tools,,,Marketplace optimization
Account,GTM & Customer Engagement,,,,,,,Online Reviews
Account,GTM & Customer Engagement,,,,,,,Open Source
Account,Technographics ,Hardware,Security,System Security Software,OT Secure Remote Access Software,,,OT security
Account,Technographics ,Hardware,Network,,,,,Other
Account,Technographics ,Software,CAD & PLM,CAD Software,Other CAD Software,,,Custom CAD software
Account,GTM & Customer Engagement,,,,,,,Other Community
Account,Technographics ,Software,Commerce,Retail Software,Other Retail Software,,,Retail software
Account,Technographics ,Software,Artificial Intelligence,Generative AI Software,Synthetic Media Software,Other Synthetic Media Software,,AI media creation
Account,Technographics ,Hardware,Storage,,,,,Others
Account,Technographics ,Hardware,Computer,,,,,Others
Account,Technographics ,Hardware,Mobile Devices,,,,,Others
Account,Technographics ,Hardware,Computer Peripherals,,,,,Others
Account,Technographics ,Hardware,Telecommunications,,,,,Others
Account,Technographics ,Software,Sales Tools,Sales Acceleration Software,Outbound Call Tracking Software,,,Outbound call tracking
Account,Firmographics,Company Structure,,,,,,Parent
Account,Technographics ,Software,Sales Tools,Partnerships Management,Partner Relationship Management (PRM) Software,,,Partner relationship management
Account,GTM & Customer Engagement,,,,,,,Partners
Account,Technographics ,Hardware,Security,Identity Management Software,Password Managers Software,,,Password management
Account,Technographics ,Hardware,Security,Identity Management Software,Password Policy Enforcement Software,,,Password policy
Account,Technographics ,Hardware,Security,Identity Management Software,Passwordless Authentication Software,,,Passwordless authentication
Account,Technographics ,Hardware,Security,Vulnerability Management Software,Patch Management Software,,,Patch management
Account,Technographics ,Software,Commerce,Payment Software,Payment Analytics Software,,,Payment analytics
Account,Technographics ,Software,Commerce,Payment Software,Payment Card Issuance Software,,,Card issuance
Account,Technographics ,Software,Commerce,Payment Software,Payment Gateways,,,Payment gateways
Account,Technographics ,Software,Commerce,Payment Software,Payment Processing Software,,,Payment processing
Account,Technographics ,Software,Commerce,Payment Software,Payments Orchestration Software,,,Payment orchestration
Account,Technographics ,Hardware,Telecommunications,,,,,PBX
Account,Technographics ,Software,CAD & PLM,CAD Software,PCB Design Software,,,PCB design
Account,Technographics ,Hardware,Security,DevSecOps Software,Penetration Testing Tools,,,Penetration testing
Account,Technographics ,Software,Vertical Industry,Performing Arts Software,Production Management Software,,,Production management
Account,Technographics ,Software,Vertical Industry,Performing Arts Software,Screenwriting Software,,,Screenwriting software
Account,Technographics ,Software,Vertical Industry,Performing Arts Software,Theater Venue Management Software,,,Theater venue management
Person,Relevance Signals,Personal,,,,,,Personal Achievements and Milestones
Person,Demographics,Contact Info,,,,,,Personal Email
Person,Demographics,Contact Info,,,,,,Personal Phone
Account,Technographics ,Software,Vertical Industry,Pet Care Software,Kennel Software,,,Kennel software
Account,Technographics ,Software,Vertical Industry,Pet Care Software,Pet Grooming Software,,,Pet grooming software
Account,Technographics ,Software,Vertical Industry,Pet Care Software,Pet Sitting and Daycare Software,,,Pet sitting software
Account,Firmographics,Contact info,,,,,,Phone Number
Account,Technographics ,Software,Design,Photography Software,Photo Editing Software,,,Photo editing
Account,Technographics ,Software,Design,Photography Software,Photo Management Software,,,Photo management
Person,Demographics,Identity,,,,,,Physical Attributes
Account,GTM & Customer Engagement,,,,,,,Platform
Person,Demographics,Device Info,,,,,,Platform
Account,GTM & Customer Engagement,,,,,,,Podcast
Person,Demographics,Identity,,,,,,Political Affinities
Account,Technographics ,Software,Vertical Industry,Political Software,Other Political Software,,,Political software
Account,Technographics ,Software,Vertical Industry,Political Software,Political Campaign Software,,,Political campaign software
Account,Technographics ,Software,Vertical Industry,Political Software,Public Affairs and Advocacy Software,,,Public affairs
Person,Demographics,Name,,,,,,Prefix
Account,Technographics ,Software,Sales Tools,Quote Management Software,Pricing Software,,,Pricing optimization
Account,Technographics ,Software,Commerce,E-Commerce Software,Print On Demand Software,,,Print on demand
Account,Technographics ,Hardware,Computer Peripherals,,,,,Printers
Account,Technographics ,Software,IT Management,Process Automation Software,Business Process Management Software,,,Business process management
Account,Technographics ,Software,IT Management,Process Automation Software,Decision Management Software,,,Decision management
Account,Technographics ,Software,IT Management,Process Automation Software,Digital Process Automation (DPA) Software,,,Digital process automation
Account,Technographics ,Software,IT Management,Process Automation Software,Intelligent Document Processing (IDP) Software,,,Intelligent document processing
Account,Technographics ,Software,IT Management,Process Automation Software,Other Process Automation Software,,,Process automation
Account,Technographics ,Software,IT Management,Process Automation Software,Process Mining Tools,,,Process mining
Account,Technographics ,Software,IT Management,Process Automation Software,Process Orchestration Software,,,Process orchestration
Account,Technographics ,Software,IT Management,Process Automation Software,Robotic Process Automation (RPA) Software,,,RPA
Account,Technographics ,Software,IT Management,Process Automation Software,Workflow Management Software,,,Workflow management
Account,Technographics ,Software,ERP,Procurement Software,Accounts Payable (AP) & Spend Analysis Software,,,Accounts payable
Account,Technographics ,Software,ERP,Procurement Software,Procure to Pay Software,,,Procure to pay
Account,Technographics ,Software,ERP,Procurement Software,Purchasing Software,,,Purchasing software
Account,Technographics ,Software,ERP,Procurement Software,RFP Software,,,RFP management
Account,Technographics ,Software,ERP,Procurement Software,Spend Management Software,,,Spend management
Account,Technographics ,Software,ERP,Procurement Software,Vendor Management Software,,,Vendor management
Account,Technographics ,Software,Commerce,E-Commerce Software,Product Information Management (PIM) Systems,,,PIM systems
Account,GTM & Customer Engagement,,,,,,,Product Tour
Account,GTM & Customer Engagement,,,,,,,Product-Led
Person,Relevance Signals,Professional,,,,,,Professional Achievements and Milestones
Person,Demographics,Contact Info,,,,,,Professional Email
Account,Technographics ,Software,ERP,"Project, Portfolio & Program Management Software",Capital Project Management Software,,,Capital project management
Account,Technographics ,Software,ERP,"Project, Portfolio & Program Management Software",Earned Value Management Software,,,Earned value management
Account,Technographics ,Software,ERP,"Project, Portfolio & Program Management Software",Kanban Project Management Software,,,Kanban project management
Account,Technographics ,Software,ERP,"Project, Portfolio & Program Management Software",Project and Portfolio Management Software,,,Project and portfolio management
Account,Technographics ,Software,ERP,"Project, Portfolio & Program Management Software",Project Collaboration Software,,,Project collaboration
Account,Technographics ,Software,ERP,"Project, Portfolio & Program Management Software",Project Cost Management Software,,,Project cost management
Account,Technographics ,Software,ERP,"Project, Portfolio & Program Management Software",Project Management Software,,,Project management software
Account,Technographics ,Software,ERP,"Project, Portfolio & Program Management Software",Project Management Tools Software,,,Project management tools
Account,Technographics ,Software,ERP,"Project, Portfolio & Program Management Software",Resource Management Software,,,Resource management
Account,Technographics ,Software,ERP,"Project, Portfolio & Program Management Software",Strategic Planning and Execution Software,,,Strategic planning
Account,Technographics ,Software,ERP,"Project, Portfolio & Program Management Software",Task Management Software,,,Task management
Account,Technographics ,Software,ERP,"Project, Portfolio & Program Management Software",Work Management Software,,,Work management
Account,Technographics ,Software,Sales Tools,Quote Management Software,Proposal Software,,,Proposal creation
Account,Technographics ,Hardware,Security,Confidentiality Software,Proxy Network Software,,,Proxy networks
Account,Technographics ,Software,Vertical Industry,Public Safety Software,Armory Management Software,,,Armory management
Account,Technographics ,Software,Vertical Industry,Public Safety Software,Critical Event Management (CEM) Platforms Software,,,CEM platforms
Account,Technographics ,Software,Vertical Industry,Public Safety Software,Emergency Management Software,,,Emergency management
Account,Technographics ,Software,Vertical Industry,Public Safety Software,Fire Department Software,,,Fire department
Account,Technographics ,Software,Vertical Industry,Public Safety Software,Law Enforcement Software,Court Management Software,,Court management
Account,Technographics ,Software,Vertical Industry,Public Safety Software,Law Enforcement Software,Crime Analytics Software,,Crime analysis
Account,Technographics ,Software,Vertical Industry,Public Safety Software,Law Enforcement Software,Evidence Management Software,,Evidence tracking
Account,Technographics ,Software,Vertical Industry,Public Safety Software,Law Enforcement Software,Jail Management Software,,Jail management
Account,Technographics ,Software,Vertical Industry,Public Safety Software,Law Enforcement Software,Officer Field Training Software,,Field training
Account,Technographics ,Software,Vertical Industry,Public Safety Software,Law Enforcement Software,Other Law Enforcement Software,,Law enforcement tools
Account,Technographics ,Software,Vertical Industry,Public Safety Software,Law Enforcement Software,Police Records Management System (RMS),,Police records management
Account,Technographics ,Software,Vertical Industry,Public Safety Software,Other Public Safety Software,,,Public safety software
Account,Technographics ,Software,Vertical Industry,Public Sector Software,Citizen Engagement Software,,,Citizen engagement
Account,Technographics ,Software,Vertical Industry,Public Sector Software,Citizen Request Software,,,Citizen requests
Account,Technographics ,Software,Vertical Industry,Public Sector Software,Government Procurement Software,,,Government procurement
Account,Technographics ,Software,Vertical Industry,Public Sector Software,Other Government Software,,,Government software
Account,Technographics ,Software,Vertical Industry,Public Sector Software,Public Financial Management (PFM) Systems,,,PFM systems
Account,Technographics ,Software,Vertical Industry,Public Sector Software,Public Records Management Software,,,Public records management
Account,Technographics ,Software,Vertical Industry,Public Sector Software,Public Transportation Software,,,Public transportation
Account,Technographics ,Software,Vertical Industry,Public Sector Software,Tax & Revenue Collection Software,,,Tax collection
Account,Technographics ,Software,Sales Tools,Quote Management Software,Quote-to-Cash Software,,,Quote management
Account,Technographics ,Hardware,Servers,,,,,Rack
Account,GTM & Customer Engagement,,,,,,,RBAC/ABAC Pricing
Account,Technographics ,Software,Vertical Industry,Real Estate Software,Brokerage Management Software,,,Brokerage management
Account,Technographics ,Software,Vertical Industry,Real Estate Software,Lease Administration Software,,,Lease administration
Account,Technographics ,Software,Vertical Industry,Real Estate Software,Property Management Software,,,Property management
Account,Technographics ,Software,Vertical Industry,Real Estate Software,Real Estate CRM Software,,,Real estate CRM
Account,Technographics ,Software,Vertical Industry,Real Estate Software,Multiple Listing Service (MLS) Software,,,MLS software
Account,Technographics ,Software,Vertical Industry,Real Estate Software,Real Estate Marketing Software,,,Real estate marketing
Account,Technographics ,Software,Vertical Industry,Real Estate Software,Real Estate Activities Management Software,,,Real estate activity management
Account,Technographics ,Software,Vertical Industry,Real Estate Software,Community Association Management Software,,,Community association management
Account,Technographics ,Software,Vertical Industry,Real Estate Software,Home Inspection Software,,,Home inspection
Account,Technographics ,Software,Vertical Industry,Real Estate Software,Lease Accounting Software,,,Lease accounting
Account,Technographics ,Software,Vertical Industry,Real Estate Software,Other Real Estate Software,,,Real estate software
Account,Technographics ,Software,Vertical Industry,Real Estate Software,Package Tracking Software,,,Package tracking
Account,Technographics ,Software,Vertical Industry,Real Estate Software,Property Intelligence Software,,,Property intelligence
Account,Technographics ,Software,Vertical Industry,Real Estate Software,Real Estate Investment Management Software,,,Real estate investment management
Account,Technographics ,Software,Vertical Industry,Real Estate Software,Real Estate License School Software,,,Real estate license
Account,Technographics ,Software,Vertical Industry,Real Estate Software,Real Estate Virtual Tour Software,,,Real estate virtual tours
Account,Technographics ,Software,Vertical Industry,Real Estate Software,Rental Payment Software,,,Rental payment
Account,Technographics ,Software,Vertical Industry,Real Estate Software,Self-Storage Facility Management Software,,,Self-storage management
Account,Technographics ,Software,Vertical Industry,Real Estate Software,Title Production Software,,,Title production
Account,Technographics ,Software,Vertical Industry,Real Estate Software,Vacation Rental Software,,,Vacation rental software
Account,Technographics ,Software,Commerce,Retail Software,Rebate Management Software,,,Rebate management
Account,Technographics ,Software,HR,Recruiting Software,Talent Acquisition Suites Software,Recruitment Marketing Platforms,,Job marketing
Account,Technographics ,Software,HR,Recruiting Software,Talent Acquisition Suites Software,Applicant Tracking Systems (ATS),,Applicant management
Account,Technographics ,Software,HR,Recruiting Software,Talent Acquisition Suites Software,Onboarding Software,,Employee onboarding
Account,Technographics ,Software,HR,Recruiting Software,Video Interviewing Software,,,Video interviewing
Account,Technographics ,Software,HR,Recruiting Software,Pre-Employment Screening Software,Talent Assessment Software,,Skills assessments
Account,Technographics ,Software,HR,Recruiting Software,Pre-Employment Screening Software,Background Check Software,,Background checks
Account,Technographics ,Software,HR,Recruiting Software,Pre-Employment Screening Software,Drug Testing Software,,Drug screening
Account,Technographics ,Software,HR,Recruiting Software,Pre-Employment Screening Software,Technical Skills Screening Software,,Technical tests
Account,Technographics ,Software,HR,Recruiting Software,Other Recruiting Software,,,Recruiting software
Account,Technographics ,Software,HR,Recruiting Software,Candidate Relationship Management Software,,,Candidate relationship management
Account,Technographics ,Software,HR,Recruiting Software,Diversity Recruiting Software,,,Diversity recruiting
Account,Technographics ,Software,HR,Recruiting Software,Employee Referral Software,,,Employee referral
Account,Technographics ,Software,HR,Recruiting Software,Job Description Management Software,,,Job description management
Account,Technographics ,Software,HR,Recruiting Software,Job Search Sites,,,Job searching
Account,Technographics ,Software,HR,Recruiting Software,Programmatic Job Advertising Software,,,Programmatic advertising
Account,Technographics ,Software,HR,Recruiting Software,Recruiting Automation Software,,,Automation
Account,Technographics ,Software,HR,Recruiting Software,Virtual Career Fair Platforms,,,Virtual career fairs
Account,Relevance Signals,Hiring,,,,,,Recruiting Velocity: High
Account,Relevance Signals,Hiring,,,,,,Recruiting Velocity: Low
Account,Relevance Signals,Hiring,,,,,,Recruiting Velocity: Moderate
Account,Relevance Signals,Hiring,,,,,,Recruiting Velocity: None
Account,Relevance Signals,Hiring,,,,,,Recruiting Velocity: Very High
Account,GTM & Customer Engagement,,,,,,,Referral Program
Person,Relevance Signals,Personal,,,,,,Relationship Milestones
Person,Demographics,Identity,,,,,,Religion
Account,GTM & Customer Engagement,,,,,,,Remote First Workplace
Account,GTM & Customer Engagement,,,,,,,Remote Workplace
Account,GTM & Customer Engagement,,,,,,,Reseller Program
Account,GTM & Customer Engagement,,,,,,,Resources
Account,Technographics ,Software,Commerce,POS Software,Restaurant POS Systems,,,Restaurant POS systems
Account,Technographics ,Software,Commerce,Retail Software,Retail Analytics Software,,,Retail analytics
Account,Technographics ,Software,Commerce,Retail Software,Retail Assortment Planning Software,,,Retail assortment planning
Account,GTM & Customer Engagement,,,,,,,Retail Channel
Account,Technographics ,Software,Commerce,Retail Software,Retail Distributed Order Management Systems,,,Order management
Account,Technographics ,Software,Commerce,Retail Software,Retail Execution Software,,,Retail execution
Account,Technographics ,Software,Commerce,Retail Software,Retail Intelligence Software,,,Retail intelligence
Account,Technographics ,Software,Commerce,Retail Software,Retail Management Software,,,Retail management
Account,Technographics ,Software,Commerce,POS Software,Retail POS Systems,,,Retail POS systems
Account,Technographics ,Software,Commerce,Retail Software,Retail Pricing Software,,,Retail pricing
Account,Technographics ,Software,Commerce,Retail Software,Retail Space Planning Software,,,Retail space planning
Account,Technographics ,Software,Commerce,Retail Software,Retail Task Management Software,,,Retail task management
Account,Firmographics,Size,,,,,,Revenue Range
Account,Technographics ,Software,Commerce,E-Commerce Software,Review Management Software,,,Review management
Account,Technographics ,Hardware,Security,Identity Management Software,Risk-Based Authentication Software,,,Risk-based authentication
Account,Technographics ,Hardware,Security,Vulnerability Management Software,Risk-Based Vulnerability Management Software,,,Vulnerability management
Account,Technographics ,Hardware,Network,,,,,Router
Account,Technographics ,Hardware,Security,Application Security Software,Runtime Application Self-Protection (RASP) Software,,,RASP software
Account,Technographics ,Hardware,Security,Cloud Security Software,SaaS Security Posture Management (SSPM) Solutions,,,SaaS security management
Account,Technographics ,Software,Sales Tools,Sales Acceleration Software,Sales Coaching Software,,,Sales coaching
Account,Technographics ,Software,Sales Tools,Sales Acceleration Software,Sales Enablement Software,,,Sales enablement
Account,Technographics ,Software,Sales Tools,Sales Acceleration Software,Sales Engagement Software,,,Sales engagement
Account,Technographics ,Software,Sales Tools,Sales Acceleration Software,Sales Performance Management Software,,,Sales performance management
Account,Technographics ,Software,Sales Tools,Sales Acceleration Software,Sales Planning Software,,,Sales planning
Account,Technographics ,Software,Sales Tools,Sales Acceleration Software,Sales Training and Onboarding Software,,,Training automation
Account,GTM & Customer Engagement,,,,,,,Sales-Led
Account,Technographics ,Software,Sales Tools,Sales Acceleration Software,Salesforce CRM Document Generation Software,,,Document generation
Account,Technographics ,Hardware,Storage,,,,,SAN
Account,Technographics ,Software,Collaboration & Productivity,Team Collaboration Software,Screen Sharing Software,,,Screen sharing
Account,Technographics ,Hardware,Security,Data Security Software,Secrets Management Tools,,,Secrets management
Account,Technographics ,Hardware,Security,DevSecOps Software,Secure Code Review Software,,,Code review
Account,Technographics ,Hardware,Security,Vulnerability Management Software,Secure Code Training Software,,,Secure code training
Account,Technographics ,Hardware,Security,Email Security Software,Secure Email Gateway Software,,,Secure email gateway
Account,Technographics ,Hardware,Security,Web Security Software,Secure Web Gateways,,,Secure web gateways
Account,Technographics ,Hardware,Security,Vulnerability Management Software,Security Awareness Training Software,,,Security awareness
Account,Technographics ,Hardware,Security,System Security Software,Security Information and Event Management (SIEM) Software,,,Security event management
Account,Technographics ,Hardware,Security,System Security Software,"Security Orchestration, Automation, and Response (SOAR) Software",,,SOAR software
Account,GTM & Customer Engagement,,,,,,,Security Page
Account,Technographics ,Hardware,Security,Identity Management Software,Self-Service Password Reset (SSPR) Software,,,Self-service password reset
Account,Technographics ,Software,Commerce,E-Commerce Software,Shopping Cart Software,,,Shopping cart
Account,Firmographics,Industry,,,,,,SIC Code
Account,Firmographics,Industry,,,,,,SIC Description
Account,Technographics ,Hardware,Security,Identity Management Software,Single Sign-On (SSO) Solutions,,,Single sign-on
Person,Professional,,,,,,,Skills
Account,GTM & Customer Engagement,,,,,,,Slack Community
Account,Technographics ,Software,Commerce,E-Commerce Software,Social Commerce Platforms,,,Social commerce
Account,Technographics ,Hardware,Security,DevSecOps Software,Software Bill of Materials (SBOM) Software,,,SBOM management
Account,Technographics ,Hardware,Security,DevSecOps Software,Software Composition Analysis Tools,,,Software composition analysis
Account,GTM & Customer Engagement,,,,,,,Software CTA
Account,Technographics ,Software,Design,Software Design Software,Prototyping Software,,,Prototyping tools
Account,Technographics ,Software,Design,Software Design Software,Web Design Software,,,Web design
Account,Technographics ,Software,Design,Software Design Software,Wireframing Software,,,Wireframing
Account,Technographics ,Software,CAD & PLM,CAD Software,Solar Design Software,,,Solar system design
Account,GTM & Customer Engagement,,,,,,,Solution
Account,Technographics ,Software,Artificial Intelligence,Active Learning Tools Software,Conversational Intelligence Software,Natural Language Processing (NLP) Software,Natural Language Understanding (NLU) Software,Speech processing
Account,Technographics ,Software,Vertical Industry,Sports Software,Athlete Management Software,,,Athlete management
Account,Technographics ,Software,Vertical Industry,Sports Software,Athletic Competition Management Software,,,Athletic competition management
Account,Technographics ,Software,Vertical Industry,Sports Software,Golf Software,,,Golf software
Account,Technographics ,Software,Vertical Industry,Sports Software,Other Sports Software,,,Sports software
Account,Technographics ,Software,Vertical Industry,Sports Software,Sports League Management Software,,,Sports league management
Account,Technographics ,Software,Vertical Industry,Sports Software,Sports Marketing Intelligence Software,,,Sports marketing intelligence
Account,Technographics ,Software,Vertical Industry,Sports Software,Sports Performance Analytics Software,,,Sports performance analytics
Account,Technographics ,Hardware,Security,Confidentiality Software,SSL & TLS Certificates Software,,,SSL/TLS certificates
Account,Technographics ,Hardware,Security,DevSecOps Software,Static Application Security Testing (SAST) Software,,,Static application security testing
Account,Technographics ,Hardware,Security,DevSecOps Software,Static Code Analysis Tools,,,Static code analysis
Account,Firmographics,Identity,,,,,,Stock Market Symbol
Account,Technographics ,Software,Design,Stock Media Software,Stock Footage Software,,,Stock footage
Account,Technographics ,Software,Design,Stock Media Software,Stock Photos Websites,,,Stock photos
Account,Firmographics,Performance,,,,,,Stock Performance
Account,Technographics ,Software,IT Infrastructure,Storage Management Software,Archive Storage Solutions,,,Archive storage
Account,Technographics ,Software,IT Infrastructure,Storage Management Software,Block Storage Software,,,Block storage
Account,Technographics ,Software,IT Infrastructure,Storage Management Software,Hybrid Cloud Storage Solutions,,,Hybrid cloud storage
Account,Technographics ,Software,IT Infrastructure,Storage Management Software,Object Storage Solutions,,,Object storage
Account,GTM & Customer Engagement,,,,,,,Store Locator
Account,Technographics ,Software,Commerce,E-Commerce Software,Subscription Analytics Software,,,Subscription analytics
Account,Technographics ,Software,Commerce,E-Commerce Software,Subscription Management Software,,,Subscription management
Account,Technographics ,Software,Commerce,E-Commerce Software,Subscription Revenue Management Software,,,Subscription revenue management
Account,Firmographics,Company Structure,,,,,,Subsidiary
Account,Technographics ,Software,Supply Chain & Logistics,Supply Chain Suites,Supplier Relationship Management (SRM) Software,,,Supplier relationship management
Account,Technographics ,Software,Supply Chain & Logistics,Supply Chain Suites,Supply Chain Business Networks,,,Supply chain networks
Account,Technographics ,Software,Supply Chain & Logistics,Supply Chain Suites,Supply Chain Cost-To-Serve Analytics Software,,,Cost-to-serve analytics
Account,Technographics ,Software,Supply Chain & Logistics,Supply Chain Suites,Supply Chain Planning Software,,,Supply chain planning
Account,Technographics ,Software,Supply Chain & Logistics,Supply Chain Suites,Supply Chain Visibility Software,,,Supply chain visibility
Account,GTM & Customer Engagement,,,,,,,Support Chat
Account,Technographics ,Hardware,Network,,,,,Switch
Account,Technographics ,Hardware,Mobile Devices,,,,,Tablet
Account,Technographics ,Software,HR,Talent Management Software,Training eLearning Software,Corporate Learning Management Systems,,Training management
Account,Technographics ,Software,HR,Talent Management Software,Training eLearning Software,Course Authoring Software,,Course creation
Account,Technographics ,Software,HR,Talent Management Software,Training eLearning Software,Digital Credential Management Software,,Digital certificate creation
Account,Technographics ,Software,HR,Talent Management Software,Training eLearning Software,eLearning Content Software,,eLearning modules
Account,Technographics ,Software,HR,Talent Management Software,Training eLearning Software,Harassment Prevention Training Software,,Workplace training
Account,Technographics ,Software,HR,Talent Management Software,Training eLearning Software,Learning Experience Platforms (LXP),,Learning portals
Account,Technographics ,Software,HR,Talent Management Software,Training eLearning Software,Mentoring Software,,Mentor matching
Account,Technographics ,Software,HR,Talent Management Software,Training eLearning Software,Microlearning Platforms,,Microlearning modules
Account,Technographics ,Software,HR,Talent Management Software,Training eLearning Software,Training Management Software,,Training scheduling
Account,Technographics ,Software,HR,Talent Management Software,Performance Management Systems,,,Performance reviews
Account,Technographics ,Software,HR,Talent Management Software,Employee Engagement Software,,,Employee engagement
Account,Technographics ,Software,HR,Talent Management Software,Compensation Management Software,,,Compensation management
Account,Technographics ,Software,HR,Talent Management Software,360 Feedback Tools Software,,,360-degree feedback
Account,Technographics ,Software,HR,Talent Management Software,Career Management Software,,,Career management
Account,Technographics ,Software,HR,Talent Management Software,Employee Experience Software,,,Employee experience
Account,Technographics ,Software,HR,Talent Management Software,Employee Recognition Software,,,Employee recognition
Account,Technographics ,Software,HR,Talent Management Software,Employer of Record (EOR) Software,,,Employer of record
Account,Technographics ,Software,HR,Talent Management Software,Exit Interview Management Software,,,Exit interviews
Account,Technographics ,Software,HR,Talent Management Software,Offboarding Software,,,Offboarding management
Account,Technographics ,Software,HR,Talent Management Software,Relocation Management Software,,,Relocation services
Account,Technographics ,Software,HR,Talent Management Software,Salary Benchmarking Software,,,Salary benchmarking
Account,Technographics ,Software,HR,Talent Management Software,Skills Management Software,,,Skills tracking
Account,Technographics ,Software,HR,Talent Management Software,Succession Planning Software,,,Succession planning
Account,Technographics ,Software,HR,Talent Management Software,Talent Intelligence Software,,,Talent intelligence
Account,Technographics ,Software,HR,Talent Management Software,Team Building Software,,,Team building
Account,Technographics ,Hardware,Telecommunications,,,,,Telephone Instrument
Account,GTM & Customer Engagement,,,,,,,Templates
Account,Technographics ,Software,Artificial Intelligence,Active Learning Tools Software,Conversational Intelligence Software,Natural Language Processing (NLP) Software,Natural Language Generation (NLG) Software,Text recognition
Account,Technographics ,Software,Artificial Intelligence,Generative AI Software,Synthetic Media Software,Text to Speech Software,,Speech-to-text
Account,Technographics ,Hardware,Computer,,,,,Thin Client
Account,Technographics ,Software,Sales Tools,Partnerships Management,Through-Channel Marketing Software,,,Marketing automation
Account,Technographics ,Hardware,Servers,,,,,Tower
Account,Technographics ,Software,Commerce,Consumer Goods Software,Trade Promotion Management Software,,,Trade promotion
Account,GTM & Customer Engagement,,,,,,,Traffic Rank 100K-200K
Account,GTM & Customer Engagement,,,,,,,Traffic Rank 200K-300K
Account,GTM & Customer Engagement,,,,,,,Traffic Rank 300K-500K
Account,GTM & Customer Engagement,,,,,,,Traffic Rank 500K-1M
Account,GTM & Customer Engagement,,,,,,,Traffic Rank Top 100K
Account,GTM & Customer Engagement,,,,,,,Transparent Pricing
Account,Technographics ,Software,Vertical Industry,Transportation Software,Heavy-Duty Repair Software,,,Heavy-duty repair
Account,Technographics ,Software,Vertical Industry,Transportation Software,Other Transportation Software,,,Transportation software
Account,Technographics ,Software,Vertical Industry,Transportation Software,Taxi & Limousine Software,,,Taxi software
Account,Technographics ,Software,Vertical Industry,Transportation Software,Trucking Software,,,Trucking software
Person,Relevance Signals,Personal,,,,,,Travel and Relocation
Account,Technographics ,Software,Vertical Industry,Travel Arrangement Software,Other Travel Arrangement Software,,,Travel arrangement software
Account,Technographics ,Software,Vertical Industry,Travel Arrangement Software,Tour Operator Software,,,Tour operator software
Account,Technographics ,Software,Vertical Industry,Travel Arrangement Software,Travel Agency Software,,,Travel agency software
Account,GTM & Customer Engagement,,,,,,,Trust Center
Account,Firmographics,Social,,,,,,Twitter ID
Person,Demographics,Social,,,,,,Twitter ID of contact
Account,Technographics ,Hardware,Security,Network Security Software,Unified Threat Management Software,,,Unified threat management
Account,Technographics ,Software,Commerce,E-Commerce Software,Usage-based Billing Software,,,Usage-based billing
Account,Technographics ,Hardware,Security,User Threat Prevention Software,User and Entity Behavior Analytics (UEBA) Software,,,User behavior analytics
Account,Technographics ,Hardware,Security,Identity Management Software,User Provisioning and Governance Tools,,,User provisioning
Account,Technographics ,Software,Vertical Industry,Utilities Software,Energy Management Software,,,Energy management
Account,Technographics ,Software,Vertical Industry,Utilities Software,Meter Data Management Systems,,,Meter data management
Account,Technographics ,Software,Vertical Industry,Utilities Software,Other Utilities Software,,,Utilities software
Account,Technographics ,Software,Vertical Industry,Utilities Software,Smart Utilities Software,,,Smart utilities
Account,Technographics ,Software,Vertical Industry,Utilities Software,Utilities’ Customer Information System (CIS),,,Utilities’ customer information
Account,Technographics ,Software,Sales Tools,Presales Software,Value Selling Tools,,,Value-based selling
Person,Relevance Signals,Personal,,,,,,Vehicle-related Events
Account,Technographics ,Hardware,Security,Risk Assessment Software,Vendor Security and Privacy Assessment Software,,,Vendor security management
Account,Technographics ,Software,Vertical Industry,Veterinary Software,Other Veterinary Software,,,Veterinary software
Account,Technographics ,Software,Vertical Industry,Veterinary Software,Veterinary Practice Management Software,,,Veterinary practice management
Account,GTM & Customer Engagement,,,,,,,Video Content
Account,Technographics ,Software,Design,Video Software,Animation Software,,,Animation software
Account,Technographics ,Software,Design,Video Software,Business Entertainment Software,,,Business entertainment
Account,Technographics ,Software,Design,Video Software,Live Stream Software,,,Live streaming
Account,Technographics ,Software,Design,Video Software,Other Video Software,,,Video software
Account,Technographics ,Software,Design,Video Software,OTT Platforms,,,OTT platforms
Account,Technographics ,Software,Design,Video Software,Video Content Creation Software,,,Video content creation
Account,Technographics ,Software,Design,Video Software,Video Editing Software,,,Video editing
Account,Technographics ,Software,Design,Video Software,Video Effects Software,,,Video effects
Account,Technographics ,Software,Design,Video Software,Video Hosting Platforms,,,Video hosting
Account,Technographics ,Software,Commerce,E-Commerce Software,Virtual Fitting Software,,,Virtual fitting
Account,Technographics ,Software,AR/VR,Virtual Reality Software,Virtual Reality (VR) Collaboration Platforms,,,VR collaboration
Account,Technographics ,Software,AR/VR,Virtual Reality Software,Virtual Reality (VR) Development Software,Virtual Reality (VR) Software Development Kits,,VR environment development
Account,Technographics ,Software,Collaboration & Productivity,Team Collaboration Software,Virtual Workspaces,,,Virtual workspaces
Account,Technographics ,Software,Collaboration & Productivity,Team Collaboration Software,Visual Collaboration Platforms,,,Visual collaboration
Account,Technographics ,Software,Sales Tools,Quote Management Software,Visual Configuration Software,,,Visual configuration
Account,GTM & Customer Engagement,,,,,,,Visual Product
Account,Technographics ,Software,AR/VR,Virtual Reality Software,VR Content Management Systems,,,VR content management
Account,Technographics ,Software,AR/VR,Virtual Reality Software,VR Visualization Software,,,VR visualization
Account,Technographics ,Hardware,Security,DevSecOps Software,Vulnerability Scanner Software,,,Vulnerability scanning
Account,Technographics ,Software,IT Infrastructure,Web Accelerator Software,Web Server Accelerator Software,,,Web server accelerator
Account,Technographics ,Software,Content Management,Web Accessibility Software,Digital Accessibility Platforms,,,Digital accessibility
Account,Technographics ,Software,Content Management,Web Accessibility Software,Digital Accessibility Tools,,,Digital accessibility tools
Account,Technographics ,Software,Content Management,Web Accessibility Software,Other Digital Accessibility Software,,,Digital accessibility software
Account,Technographics ,Software,Content Management,Web Accessibility Software,Website Accessibility Software,Website Accessibility Plugins Software,,Accessibility plugins
Account,Technographics ,Software,Development,Web Frameworks,Other Web Frameworks Software,,,Web frameworks
Account,Technographics ,Software,Development,Web Frameworks,JavaScript Web Frameworks,,,JavaScript web frameworks
Account,Technographics ,Software,Development,Web Frameworks,Java Web Frameworks,,,Java web frameworks
Account,Technographics ,Software,Development,Web Frameworks,PHP Web Frameworks,,,PHP web frameworks
Account,Technographics ,Software,Development,Web Frameworks,Python Web Frameworks,,,Python web frameworks
Account,Technographics ,Software,Hosting,Web Hosting Providers,Cloud Web Hosting Provider,,,Cloud hosting
Account,Technographics ,Software,Hosting,Web Hosting Providers,Colocation Hosting Providers,,,Colocation hosting
Account,Technographics ,Software,Hosting,Web Hosting Providers,Dedicated Hosting Providers,,,Dedicated hosting
Account,Technographics ,Software,Hosting,Web Hosting Providers,Managed Hosting Providers,,,Managed hosting
Account,Technographics ,Software,Hosting,Web Hosting Providers,Reseller Hosting Software,,,Reseller hosting
Account,Technographics ,Software,Hosting,Web Hosting Providers,Shared Hosting Providers,,,Shared hosting
Account,Technographics ,Software,Hosting,Web Hosting Providers,WordPress Hosting Providers,,,WordPress hosting
Account,GTM & Customer Engagement,,,,,,,Webinars
Account,Firmographics,Identity,,,,,,Website
Account,Technographics ,Hardware,Security,Web Security Software,Website Security Software,,,Website security
Account,Technographics ,Software,Vertical Industry,"Wine, Beer and Spirits Software",Winery Software,Winery Management Software,,Winery management
Account,Technographics ,Hardware,Network,,,,,Wireless
Account,Firmographics,Identity,,,,,,Year Founded
Account,Firmographics,Social,,,,,,YouTube ID
Person,Demographics,Social,,,,,,Youtube ID
Account,Technographics ,Software,Zero Trust,Zero Trust Architecture Software,Zero Trust Networking Software,,,Zero trust networking
            `;

const constants = {
  optionsCountry: optionsCountry,
  optionsIndustry: optionsIndustry,
  optionsRevenueRange: optionsRevenueRange,
  optionsEmployeeRange: optionsEmployeeRange,
  empMap: empMap,
  keywords: keywords,
  optionsCompany: optionsCompany,
  optionsTechnology: optionsTechnology,
  optionsAdvancedTechnology: optionsAdvancedTechnology,
  chooseList: chooseList,
  mapCompanyName: mapCompanyName,
  mapURL: mapURL,
  syncMode: syncMode,
  syncFrequency: syncFrequency,
  mapValue: mapValue,
  fitScore: fitScore,
  jobLevel: jobLevel,
  searchFilterIndustry: searchFilterIndustry,
  colValues: colValues,
  planOptions: planOptions,
  ptypeOptions: ptypeOptions,
  enrichOptions: enrichOptions,
  leadFields: leadOptions,
  acFields: uniqueAcOptions,
  filterDropdown: filterDropdown,
  threads: threads,
  collection: collection,
  ographHierarchyCsV: ographHierarchyCsV,
  industrySubindustriesMap: industrySubindustriesMap
};
export default constants;
