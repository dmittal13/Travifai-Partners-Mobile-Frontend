import React from 'react';
import AmenitiesFormComponent from '../../../../components/Hotelier/AmenitiesFormScreen';

const BeautyandSpaScreen = () => {
  return (
    <AmenitiesFormComponent
      categoryKey="BEAUTY_SPA"
      headerTitle="Beauty and SPA"
      customBackScreen="AmenitiesMain"
      nextScreen="AmenitiesMain"
    />
  );
};

export default BeautyandSpaScreen;
