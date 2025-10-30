import React from 'react';
import AmenitiesFormComponent from '../../../../components/Hotelier/AmenitiesFormScreen';

const FoodAndDrinkScreen = () => {
  return (
    <AmenitiesFormComponent
      categoryKey="FOOD_DRINK"
      headerTitle="Food and Drinks"
      customBackScreen="AmenitiesMain"
      nextScreen="HealthAndWellness"
    />
  );
};

export default FoodAndDrinkScreen;
