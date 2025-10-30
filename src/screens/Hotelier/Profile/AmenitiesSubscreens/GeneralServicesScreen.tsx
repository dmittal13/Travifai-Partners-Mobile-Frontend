import React from 'react';
import AmenitiesFormComponent from '../../../../components/Hotelier/AmenitiesFormScreen';

const GeneralServicesScreen = () => {
  return (
    <AmenitiesFormComponent
      categoryKey="SERVICES"
      headerTitle="General Services"
      customBackScreen="AmenitiesMain"
      nextScreen="OutdoorActivities"
    />
  );
};

export default GeneralServicesScreen;
