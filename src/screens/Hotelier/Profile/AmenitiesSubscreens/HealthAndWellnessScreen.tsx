import React from 'react';
import AmenitiesFormComponent from '../../../../components/Hotelier/AmenitiesFormScreen';

const HealthAndWellnessScreen = () => {
  return (
    <AmenitiesFormComponent
      categoryKey="HEALTH"
      headerTitle="Health and Wellness"
      customBackScreen="AmenitiesMain"
      nextScreen="BusinessCenter"
    />
  );
};

export default HealthAndWellnessScreen;
