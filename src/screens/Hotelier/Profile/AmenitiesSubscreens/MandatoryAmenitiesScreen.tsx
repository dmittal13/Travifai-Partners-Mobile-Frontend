import React from 'react';
import AmenitiesFormComponent from '../../../../components/Hotelier/AmenitiesFormScreen';

const MandatoryAmenitiesScreen = () => {
  return (
    <AmenitiesFormComponent
      categoryKey="MANDATORY"
      headerTitle="Mandatory Amenities"
      customBackScreen="AmenitiesMain"
      nextScreen="BasicFacilities"
    />
  );
};

export default MandatoryAmenitiesScreen;
