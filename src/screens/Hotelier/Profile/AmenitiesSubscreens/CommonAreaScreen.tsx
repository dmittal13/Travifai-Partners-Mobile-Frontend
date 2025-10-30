import React from 'react';
import AmenitiesFormComponent from '../../../../components/Hotelier/AmenitiesFormScreen';

const CommonAreaScreen = () => {
  return (
    <AmenitiesFormComponent
      categoryKey="COMMON_AREAS"
      headerTitle="Common Area"
      customBackScreen="AmenitiesMain"
      nextScreen="FoodAndDrink"
    />
  );
};

export default CommonAreaScreen;
