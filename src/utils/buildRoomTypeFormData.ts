export const buildRoomTypeFormData = (room: any): FormData => {
  const formData = new FormData();

  formData.append('roomTypeName', room.roomType);
  formData.append('floorNumber', String(room.floorNumber || '0'));
  formData.append('totalRooms', String(room.count));
  formData.append('roomType', room.roomType);
  formData.append('bedType', room.bedType);
  formData.append('roomView', room.roomView);
  formData.append('smokingAllowed', room.smokingAllowed ? 'true' : 'false');
  formData.append('extraBedAllowed', room.extraBed ? 'true' : 'false');

  formData.append('amenities', JSON.stringify([]));

  formData.append('availabilityStart', room.startDate);
  formData.append('availabilityEnd', room.startDate);

  formData.append('baseAdult', String(room.baseAdult));
  formData.append('maxAdult', String(room.maximumAdult));
  formData.append('maxChildren', String(room.maximumChildren));
  formData.append('maxOccupancy', String(room.maximumOccupancy));
  formData.append('baseRate', String(room.basePrice));
  formData.append('extraAdultCharge', String(room.extraAdultCharge));
  formData.append('childCharge', String(room.extraChildCharge));
  formData.append('totalRoomsInProperty', String(room.count));

  // Attach images (assuming they are local file objects or React Native image picker response)
  room.image?.forEach((file: any, index: number) => {
    if (file?.uri && file?.type && file?.name) {
      formData.append('uploadRoomImages', {
        uri: file.uri,
        type: file.type,
        name: file.name || `image_${index}.jpg`,
      } as any);
    }
  });

  return formData;
};
