import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const SignalDataTable = ({ data }) => {
  // Function to extract and format signal data
  const extractSignalData = (signals) => {
    const formattedData = {};
    
    signals.forEach(signal => {
      if (Array.isArray(signal)) {
        signal.forEach(item => {
          if (item.ic_category) {
            if (!formattedData[item.ic_category]) {
              formattedData[item.ic_category] = {};
            }
            if (!formattedData[item.ic_category][item.ic_sub_category]) {
              formattedData[item.ic_category][item.ic_sub_category] = [];
            }
            formattedData[item.ic_category][item.ic_sub_category].push(item.signal);
          }
        });
      } else if (signal.technographic) {
        formattedData['Technographic'] = signal.technographic;
      }
    });

    return formattedData;
  };

  // Function to render signal details
  const renderSignalDetails = (signalData) => {
    return Object.entries(signalData).map(([category, subCategories]) => (
      <Accordion key={category}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography variant="subtitle1">{category}</Typography>
        </AccordionSummary>
        <AccordionDetails>
          {category === 'Technographic' ? (
            <div>
              {Object.entries(subCategories).map(([tech, values]) => (
                <div key={tech}>
                  <Typography variant="subtitle2">{tech}:</Typography>
                  <Typography variant="body2">{values.join(', ')}</Typography>
                </div>
              ))}
            </div>
          ) : (
            Object.entries(subCategories).map(([subCategory, signals]) => (
              <div key={subCategory}>
                <Typography variant="subtitle2">{subCategory}:</Typography>
                <Typography variant="body2">
                  {Array.isArray(signals) 
                    ? signals.map(signal => 
                        typeof signal === 'object' 
                          ? Object.entries(signal).map(([key, value]) => `${key}: ${value}`).join(', ')
                          : signal
                      ).join(', ')
                    : JSON.stringify(signals)}
                </Typography>
              </div>
            ))
          )}
        </AccordionDetails>
      </Accordion>
    ));
  };

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Account ID</TableCell>
            <TableCell>Account Name</TableCell>
            <TableCell>Tier</TableCell>
            <TableCell>Overall Score</TableCell>
            <TableCell>Website</TableCell>
            <TableCell>Signal Data</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>{data.account_id}</TableCell>
            <TableCell>{data.account_name}</TableCell>
            <TableCell>{data.tier}</TableCell>
            <TableCell>{data.overall_score}</TableCell>
            <TableCell>{data.website}</TableCell>
            <TableCell>
              {renderSignalDetails(extractSignalData(data.signal))}
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default SignalDataTable;
