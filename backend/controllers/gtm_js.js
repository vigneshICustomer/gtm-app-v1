import axios from "axios";
import { gtm_ip, gtm_js_sitetable } from "../environments/tableConfig.js";
import { connection } from "../connection/pg.js";
import { WebClient } from "@slack/web-api"
import { SLACK_WEB_VISITOR_ACCESS_TOKEN, SLACK_WEB_VISITOR_CHANNEL_ID, IPINFO_TOKEN, OPENCAGE_KEY, FINGERPRINT_API_KEY } from "../environments/environment.js";

const client = new WebClient(SLACK_WEB_VISITOR_ACCESS_TOKEN);
const channelId = SLACK_WEB_VISITOR_CHANNEL_ID;

const formatDate = (dateString) => {
  const options = {
    month: '2-digit',
    day: '2-digit',
    year: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  };
  const date = new Date(dateString);
  const formattedDate = date.toLocaleDateString('en-US', options);
  return formattedDate;
}

const fetchVisitorData = async (visitorID) => {
  const url = `https://api.fpjs.io/visitors/${visitorID}?api_key=${FINGERPRINT_API_KEY}`;
  const options = { headers: { accept: 'application/json' } };

  try {
      const response = await axios.get(url, options);
      const data = response.data;
      // console.log(data);
      return data;
  } catch (err) {
      console.error(err);
      return null;
  }
}

const fetchLocation = async (requestID) => {
  const url = `https://api.fpjs.io/events/${requestID}?api_key=${FINGERPRINT_API_KEY}`;
  const options = { headers: { accept: 'application/json' } };

  try {
      const response = await axios.get(url, options);
      const data = response.data?.products?.ipInfo?.data?.v4?.geolocation;
      // console.log(data);
      return data;
  } catch (err) {
      console.error(err);
      return "Not There";
  }
}

export const getIP = async (req, res) => {
    // console.log(req.headers);
    const { visitorID } = req.query
    const visData = await fetchVisitorData(visitorID)

    const { id, geolocation, user }= req.query;
    let { href } = req.query;
    if (!href || href === undefined) {
      href = ''
    }
    // console.log(href)
    // console.log(req.query);
    let uName = '', uEmail = '';
    if (user && user.trim() !== "") {
      uName = user?.split("|_|")[0];
      uEmail = user?.split("|_|")[1];
    }
    // console.log(id);
    // const test_ip = '112.196.137.6'
    const default_ip = '0.0.0.0'
    const ip = req.headers['x-real-ip'] ||
               req.headers['x-forwarded-for'] ||
               req.headers['cf-connecting-ip'] ||
               req.socket.remoteAddress ||
               default_ip
    // console.log(ip);
    const query = `INSERT INTO ${gtm_ip.schemaTableName} (${gtm_ip.ip}, ${gtm_ip.site_id}, ${gtm_ip.timestamp}, ${gtm_ip.fingerprint_data}) VALUES ($1, $2, current_timestamp, $3) RETURNING ${gtm_ip.timestamp}, ${gtm_ip.id}`
    const values = [ip, id, visData]
    connection.query(query, values, async (error, results) => {
      if (error) {
        // console.log(error)
        res.status(500).json({ message: 'Error fetching data' });
      } else {
        const timeStamp = results.rows[0].timestamp;
        const uID = results.rows[0].id;
        // console.log(uID)
        // console.log(timeStamp)
        const formattedTimeStamp = formatDate(timeStamp)
        // console.log(formattedTimeStamp)
        const getSiteLinkQuery = `SELECT ${gtm_js_sitetable.site_name} FROM ${gtm_js_sitetable.schemaTableName} WHERE ${gtm_js_sitetable.site_id} = '${id}'`
        // console.log(getSiteLinkQuery)
        connection.query(getSiteLinkQuery, async (error, results) => {
          if (error) {
            console.log(error)
            res.status(500).json({ message: "Error fetching data" })
          } else {
            try {
              const siteName = results.rows[0].site_name;
              const modIP = (ip === "::1") ? "112.196.137.26" : ip;
              let countryName = '', postCode = '', regionName = '';
              if (visitorID && visData && visData?.visits) {
                const locationData = await fetchLocation(visData?.visits[0]?.requestId)
                await client.chat.postMessage({
                  channel: channelId,
                  text: `
New Visitor found for \`${href || siteName}\`
Timestamp: \`${formattedTimeStamp} UTC\`
\`\`\`{
    "Visitor ID": "${visitorID}",
    "Number of Visits": "${visData?.visits?.length}",
    "geolocation": ${!locationData || (locationData === "Not There") ? `"Not There"` : JSON.stringify(locationData, null, 8)?.replace(/}$/, '    }')},
    "fingerprint_data": ${JSON.stringify(visData?.visits[0], null, 8)}}\`\`\`
View Complete Logs at the \<https://ada.gtmcopilot.com/gtmc_tag/admin|Admin Page for Website Visitors\>`
                });
                if (locationData && locationData !== "Not There") {
                  countryName = locationData?.country?.name || locationData?.country?.code;
                  postCode = locationData?.postalCode;
                  if (locationData?.subdivisions && Array.isArray(locationData?.subdivisions)) {
                    regionName = locationData?.subdivisions[0]?.name || locationData?.subdivisions[0]?.isoCode;
                  }
                }
              } else {
                if (geolocation !== "Not There") {
                  const url = `https://api.opencagedata.com/geocode/v1/json?key=${OPENCAGE_KEY}&q=${geolocation}&pretty=1`
                  // const url = `https://ipinfo.io/${modIP}?token=${IPINFO_TOKEN}`;
                  // console.log(url)
                  const config = {
                    method: 'GET',
                    url:  url,
                    headers: {
                        'Content-Type': 'application/json'
                    },
                  };
                  const ipInfoRes = await axios.request(config)
                  const ipInfo = ipInfoRes.data;
                  const components = ipInfo?.results[0]?.components;
                  let filteredComponents = {};
  
                  if (components) {
                      Object.keys(components).forEach(key => {
                          if (!key.startsWith('_') && !key.startsWith('ISO')) {
                              filteredComponents[key] = components[key];
                              if (key === 'country') {
                                countryName = components[key];
                              } else if (key === 'postcode') {
                                postCode = components[key];
                              } else if (key === 'state') {
                                regionName = components[key];
                              }
                          }
                      });
                  }
                  await client.chat.postMessage({
                    channel: channelId,
                    text: `
New Visitor found for \`${siteName}\`
Timestamp: \`${formattedTimeStamp} UTC\`
\`\`\`{
    "ip": "${ip === "::1" ? modIP : ip}",
    "geoLocation": "${geolocation}",
    "timezone": "${ipInfo?.results[0]?.annotations?.timezone?.name || "Not Available"}",
    "location_object": ${JSON.stringify(filteredComponents, null, 8)}}\`\`\`
View Complete Logs at the \<https://ada.gtmcopilot.com/gtmc_tag/admin|Admin Page for Website Visitors\>`
                  });
                } else {
                  const url = `https://ipinfo.io/${modIP}?token=${IPINFO_TOKEN}`;
                  // console.log(url)
                  const config = {
                    method: 'GET',
                    url:  url,
                    headers: {
                        'Content-Type': 'application/json'
                    },
                  };
                  const ipInfoRes = await axios.request(config)
                  const ipInfo = ipInfoRes.data;
                  countryName = ipInfo?.country || '';
                  postCode = ipInfo?.postal || '';
                  regionName = ipInfo?.region || '';
                  await client.chat.postMessage({
                    channel: channelId,
                    text: `
New Visitor found for \`${siteName}\`
Timestamp: \`${formattedTimeStamp} UTC\`
\`\`\`{
    "ip": "${ip === "::1" ? modIP : ip}",
    "city": "${ipInfo?.city || "Not Available"}",
    "region": "${ipInfo?.region || "Not Available"}",
    "country": "${ipInfo?.country || "Not Available"}",
    "geoLocation": "${ipInfo?.loc || "Not Available"}",
    "postal": "${ipInfo?.postal || "Not Available"}",
    "timezone": "${ipInfo?.timezone || "Not Available"}",
    "miscellaneous": "${(ipInfo?.domains?.domains?.length > 0) ? ipInfo?.domains?.domains : "Not Available"}"
}\`\`\`
View Complete Logs at the \<https://ada.gtmcopilot.com/gtmc_tag/admin|Admin Page for Website Visitors\>`
                  });
                }
              }
              // console.log(href)
              // console.log(countryName)
              // console.log(postCode)
              // console.log(regionName)
              // console.log(uName)
              // console.log(uEmail)

              // console.log(ip)
              // console.log(uID)

              const updateQuery = `UPDATE ${gtm_ip.schemaTableName} SET ${gtm_ip.site_href} = '${href}', ${gtm_ip.country_name} = '${countryName}', ${gtm_ip.postcode} = '${postCode}', ${gtm_ip.region_name} = '${regionName}', ${gtm_ip.user_name} = '${uName}', ${gtm_ip.user_email} = '${uEmail}' WHERE ${gtm_ip.ip} = '${ip}' AND ${gtm_ip.id} = '${uID}'`
              connection.query(updateQuery, async (error, results) => {
                if (error) {
                  console.log(error)
                  res.status(500).json({ message: "Error fetching data" })
                }
              })
            } catch (error) {
              console.log(error);
            }
            res.send({});
          }
        })
      }
    }); 
  }