export const formDataBuilder = (personalInfo, propertyInfo) => {
  const formData = new FormData();
  formData.append('hotelName', propertyInfo.hotelName);
  formData.append('businessOwnerName', personalInfo.fullName);
  formData.append('designation', personalInfo.designation);
  formData.append('contact1Phone', personalInfo.internalPhone);
  formData.append('contact1Email', personalInfo.internalEmail || '');
  formData.append('contact1Landline', '');
  formData.append('contact2Phone', personalInfo.guestPhone);
  formData.append('contact2Email', personalInfo.guestEmail || '');
  formData.append('contact2Landline', '');

  formData.append('locationLocality', propertyInfo.address.line2 || '');
  formData.append('locationStreet', propertyInfo.address.line1);
  formData.append('locationCity', propertyInfo.address.city);
  formData.append('locationState', propertyInfo.address.state);
  formData.append('locationCountry', propertyInfo.address.country);
  formData.append('locationPincode', propertyInfo.address.pincode);

  formData.append('propertyType', propertyInfo.propertyType);
  formData.append('propertyRelationship', propertyInfo.relationship);
  formData.append('onLease', propertyInfo.isOnLease ? 'true' : 'false');
  formData.append('totalRooms', propertyInfo.inventoryCount);
  formData.append(
    'registerOnOTAs',
    propertyInfo.registerOnOTAs ? 'true' : 'false',
  );
  // console.log("PropertyInfo : ",propertyInfo.videos[0].uri)
  // formData.append('commissionPercentToOTAs', propertyInfo.commissionRate || '');
  formData.append('uploadIntroVideoUrl', propertyInfo.videos[0].uri || '');

  return formData;
};
