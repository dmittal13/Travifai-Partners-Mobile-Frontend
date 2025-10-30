import React from 'react';
import AmenitiesFormComponent from '../../../../components/Hotelier/AmenitiesFormScreen';

const OutdoorActivitiesScreen = () => {
  return (
    <AmenitiesFormComponent
      categoryKey="OUTDOOR"
      headerTitle="Outdoor Activities"
      nextScreen="CommonArea"
      customBackScreen="AmenitiesMain"
    />
  );
};

export default OutdoorActivitiesScreen;
