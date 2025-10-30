import React from 'react';
import AmenitiesFormComponent from '../../../../components/Hotelier/AmenitiesFormScreen';

const BusinessCenterScreen = () => {
  return (
    <AmenitiesFormComponent
      categoryKey="BUSINESS"
      headerTitle="Business Center"
      customBackScreen="AmenitiesMain"
      nextScreen="BeautyAndSpa"
    />
  );
};

export default BusinessCenterScreen;
