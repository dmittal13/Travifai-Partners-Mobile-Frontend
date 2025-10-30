import React from 'react';
import AmenitiesFormComponent from '../../../../components/Hotelier/AmenitiesFormScreen';

const BasicFacilitiesScreen = () => {
  return (
    <AmenitiesFormComponent
      categoryKey="BASIC"
      headerTitle="Basic Facilities"
      nextScreen="GeneralServices"
      customBackScreen="AmenitiesMain"
    />
  );
};

export default BasicFacilitiesScreen;
