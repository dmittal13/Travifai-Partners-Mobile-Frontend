import React, {useCallback, useMemo, useState} from 'react';
import {
  Text,
  TextInput,
  View,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
} from 'react-native';
import {launchImageLibrary} from 'react-native-image-picker';
import {useDispatch, useSelector} from 'react-redux';
import {Formik, FieldArray} from 'formik';
import * as Yup from 'yup';
import FontAwesome5Icon from 'react-native-vector-icons/FontAwesome5';
import {RootState} from '../../../store/dashboard/store';
import {setRoomInfo} from '../../../store/dashboard/roomInfoSlice';
import {debounce} from '../../../utils/debounce';
// import {uploadToS3} from '../../utils/s3Uploader'; // Implement S3 logic here
import {useNavigation} from '@react-navigation/native';
import {styles} from './styles';
import CustomHeader from '../../../components/Hotelier/CustomHeader';
import FloatingDropdown from '../../../components/Hotelier/FloatingDropdown';
import {
  PRE_DEFINED_ROOM_TYPES,
  PRE_DEFINED_BED_TYPES,
  PRE_DEFINED_ROOM_VIEWS,
} from '../../../utils/constants';
import {FlatList, Switch} from 'react-native-gesture-handler';
import {buildRoomTypeFormData} from '../../../utils/buildRoomTypeFormData';
import {submitRoomType} from '../../../api/hotelOnboardingApi';
import {setProgress} from '../../../store/dashboard/onboardingSlice';
import {calculateFormProgress} from '../../../utils/formProgress';
import DatePicker from 'react-native-date-picker';

interface RoomInfoState {
  roomType: string;
  floorNumber: string;
  count: string;
  bedType: string;
  roomView: string;
  smokingAllowed: boolean;
  extraBed: boolean;
  baseAdult: number;
  maximumAdult: number;
  maximumChildren: number;
  maximumOccupancy: number;
  basePrice: string;
  extraAdultCharge: string;
  extraChildCharge: string;
  startDate: string;
  image: string[];
}

interface MultipleRoomState {
  rooms: RoomInfoState[];
}

const roomValidationSchema = Yup.object().shape({
  roomType: Yup.string().required('Room Type is required'),
  floorNumber: Yup.string().optional(),
  count: Yup.string().required('Number of such rooms is required'),
  bedType: Yup.string().required('Bed Type is required'),
  roomView: Yup.string().required('required'),
  smokingAllowed: Yup.boolean(),
  extraBed: Yup.boolean(),
  baseAdult: Yup.string().required(),
  maximumAdult: Yup.string().required(),
  maximumChildren: Yup.string().required(),
  maximumOccupancy: Yup.string().required(),
  basePrice: Yup.string().required(),
  extraAdultCharge: Yup.string().required(),
  extraChildCharge: Yup.string().required(),
  startDate: Yup.string().required(),
  image: Yup.array().min(1, 'At least one image is required'),
});

const validationSchema = Yup.object().shape({
  rooms: Yup.array()
    .of(roomValidationSchema)
    .min(1, 'At least one room configuration is required'),
});

const defaultRoom: RoomInfoState = {
  roomType: '',
  floorNumber: '',
  count: '',
  bedType: '',
  roomView: '',
  smokingAllowed: false,
  extraBed: false,
  baseAdult: 2,
  maximumAdult: 2,
  maximumChildren: 0,
  maximumOccupancy: 2,
  basePrice: '',
  extraAdultCharge: '',
  extraChildCharge: '',
  startDate: '',
  image: [],
};

const RoomInfoScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const roomInfo = useSelector((state: RootState) => state.roomInfo);
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [expandedRooms, setExpandedRooms] = useState<{[key: number]: boolean}>({
    0: true,
  });

  const toggleRoomExpansion = (roomIndex: number) => {
    setExpandedRooms(prev => ({
      ...prev,
      [roomIndex]: !prev[roomIndex],
    }));
  };

  const handleDateCancel = () => {
    setIsDatePickerOpen(false);
  };

  const initialValues: MultipleRoomState = useMemo(() => {
    if (roomInfo && roomInfo.rooms && roomInfo.rooms.length > 0) {
      return roomInfo;
    }
    return {
      rooms: [defaultRoom],
    };
  }, [roomInfo]);

  const debouncedSave = useCallback(
    debounce(values => dispatch(setRoomInfo(values)), 500),

    [dispatch],
  );

  const parseDropdownItem = (item: string) => {
    const match = item.match(/^(.*?)\s*\((.*?)\)$/);
    return {
      label: match ? match[1].trim() : item,
      value: item,
      description: match ? match[2].trim() : undefined,
    };
  };

  const roomTypeDropdown = useMemo(() => {
    return PRE_DEFINED_ROOM_TYPES.map(item => {
      if (typeof item === 'string') {
        return parseDropdownItem(item);
      }
      return item;
    });
  }, []);

  const bedTypeDropdown = useMemo(() => {
    return PRE_DEFINED_BED_TYPES.map(item => {
      if (typeof item === 'string') {
        return parseDropdownItem(item);
      }
      return item;
    });
  }, []);

  const roomViewDropdown = useMemo(() => {
    return PRE_DEFINED_ROOM_VIEWS.map(item => {
      if (typeof item === 'string') {
        return parseDropdownItem(item);
      }
      return item;
    });
  }, []);

  const getRoomsSummary = (room: RoomInfoState) => {
    const parts = [];
    if (room.roomType) parts.push(room.roomType);
    if (room.count) parts.push(`${room.count} rooms`);
    if (room.bedType) parts.push(room.bedType);
    return parts.length > 0 ? parts.join(' • ') : 'Configure room details';
  };

  return (
    <>
      <CustomHeader
        title="Building Rooms"
        showBack
        customBackScreen="Onboarding"
      />
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={async values => {
              dispatch(setRoomInfo(values));
              dispatch(setProgress({section: 'room', value: 100}));

              // const formData = buildRoomTypeFormData(values); // Will include `values.image`
              try {
                for (const room of values.rooms) {
                  const formData = buildRoomTypeFormData(room);
                  await submitRoomType(formData);
                }
                navigation.navigate('Onboarding');
              } catch (error) {
                console.error(`Submission Failed ${error}`);
                Alert.alert(
                  'Error',
                  'Failed to submit room configurations. Please try again.',
                );
              }
            }}>
            {({
              handleChange,
              handleSubmit,
              setFieldValue,
              values,
              errors,
              touched,
            }) => {
              const handleAutoSave =
                (roomIndex: number, field: string) => (text: string) => {
                  const updatedValues = {
                    ...values,
                    rooms: values.rooms.map((room, index) =>
                      index === roomIndex ? {...room, [field]: text} : room,
                    ),
                  };
                  debouncedSave(updatedValues);
                  setFieldValue(`rooms.${roomIndex}.${field}`, text);
                  const requiredField = [
                    'roomType',
                    'floorNumber',
                    'count',
                    'bedType',
                    'roomView',
                    'smokingAllowed',
                    'extraBed',
                    'baseAdult',
                    'maximumAdult',
                    'maximumChildren',
                    'maximumOccupancy',
                    'basePrice',
                    'extraAdultCharge',
                    'extraChildCharge',
                    'startDate',
                    'image',
                  ];
                  let totalProgress = 0;
                  updatedValues.rooms.forEach(room => {
                    totalProgress += calculateFormProgress(room, requiredField);
                  });
                  const percentage = totalProgress / updatedValues.rooms.length;
                  dispatch(setProgress({section: 'room', value: percentage}));
                  handleChange(field)(text);
                };

              const handleSwitchChange =
                (roomIndex: number, field: string) => (value: boolean) => {
                  const updated = {
                    ...values,
                    rooms: values.rooms.map((room, index) =>
                      index === roomIndex ? {...room, [field]: value} : room,
                    ),
                  };
                  debouncedSave(updated);
                  setFieldValue(`rooms.${roomIndex}.${field}`, value);
                };

              const handleCounterChange =
                (roomIndex: number, field: string) => (val: number) => {
                  const updatedValues: MultipleRoomState = {
                    ...values,
                    rooms: values.rooms.map((room, index) =>
                      index === roomIndex ? {...room, [field]: val} : room,
                    ),
                  };
                  debouncedSave(updatedValues);
                  setFieldValue(`rooms.${roomIndex}.${field}`, val);
                };

              const pickImages = async (roomIndex: number) => {
                const result = await launchImageLibrary({
                  mediaType: 'photo',
                  selectionLimit: 0,
                });

                if (result.assets && result.assets.length > 0) {
                  const newImageUris = result.assets.map(asset => asset.uri!);
                  const currentImages = values.rooms[roomIndex].image || [];
                  const updatedImages = [...currentImages, ...newImageUris];

                  const updatedValues: MultipleRoomState = {
                    ...values,
                    rooms: values.rooms.map((room, index) =>
                      index === roomIndex
                        ? {...room, image: updatedImages}
                        : room,
                    ),
                  };

                  setFieldValue(`rooms.${roomIndex}.image`, updatedImages);
                  debouncedSave(updatedValues);
                }
              };

              const handleRemoveImage = (
                roomIndex: number,
                uriToRemove: string,
              ) => {
                const updatedImages = values.rooms[roomIndex].image.filter(
                  uri => uri !== uriToRemove,
                );
                const updatedValues: MultipleRoomState = {
                  ...values,
                  rooms: values.rooms.map((room, index) =>
                    index === roomIndex
                      ? {...room, image: updatedImages}
                      : room,
                  ),
                };

                setFieldValue(`rooms.${roomIndex}.image`, updatedImages);
                debouncedSave(updatedValues);
              };

              return (
                <FieldArray name="rooms">
                  {({push, remove}) => (
                    <>
                      {values.rooms.map((room, roomIndex) => {
                        const roomErrors = errors.rooms?.[roomIndex];
                        const roomTouched = touched.rooms?.[roomIndex];
                        const isExpanded = expandedRooms[roomIndex];
                        const hasErrors =
                          roomErrors && Object.keys(roomErrors).length > 0;

                        const handleDateConfirm = date => {
                          setIsDatePickerOpen(false);
                          const formattedDate = date
                            .toISOString()
                            .split('T')[0];
                          handleAutoSave(roomIndex, 'startDate')(formattedDate);
                        };

                        return (
                          <View key={roomIndex}>
                            <TouchableOpacity
                              style={styles.roomHeader}
                              onPress={() => toggleRoomExpansion(roomIndex)}
                              activeOpacity={0.7}>
                              <View style={styles.roomHeaderLeft}>
                                <Text style={styles.roomHeaderText}>
                                  Room Configuration {roomIndex + 1}
                                </Text>
                                {!isExpanded && (
                                  <Text style={styles.roomSummaryText}>
                                    {getRoomsSummary(room)}
                                  </Text>
                                )}
                                {hasErrors && !isExpanded && (
                                  <View style={styles.errorIndicator}>
                                    <FontAwesome5Icon
                                      name="exclamation-triangle"
                                      size={12}
                                      color="#FF3B30"
                                    />
                                    <Text style={styles.errorIndicatorText}>
                                      Requires attention
                                    </Text>
                                  </View>
                                )}
                              </View>
                              <View style={styles.roomHeaderRight}>
                                {values.rooms.length > 1 && (
                                  <TouchableOpacity
                                    onPress={e => {
                                      e.stopPropagation();
                                      Alert.alert(
                                        'Remove Room',
                                        'Are you sure you want to remove this room configuration?',
                                        [
                                          {text: 'Cancel', style: 'cancel'},
                                          {
                                            text: 'Remove',
                                            style: 'destructive',
                                            onPress: () => {
                                              remove(roomIndex);
                                              // Update expanded rooms state
                                              const newExpandedRooms = {
                                                ...expandedRooms,
                                              };
                                              delete newExpandedRooms[
                                                roomIndex
                                              ];
                                              // Adjust indices for remaining rooms
                                              const adjustedExpandedRooms = {};
                                              Object.keys(
                                                newExpandedRooms,
                                              ).forEach(key => {
                                                const index = parseInt(key);
                                                if (index > roomIndex) {
                                                  adjustedExpandedRooms[
                                                    index - 1
                                                  ] = newExpandedRooms[index];
                                                } else {
                                                  adjustedExpandedRooms[index] =
                                                    newExpandedRooms[index];
                                                }
                                              });
                                              setExpandedRooms(
                                                adjustedExpandedRooms,
                                              );
                                            },
                                          },
                                        ],
                                      );
                                    }}
                                    style={styles.deleteButton}>
                                    <FontAwesome5Icon
                                      name="trash"
                                      size={16}
                                      color="#FF3B30"
                                    />
                                  </TouchableOpacity>
                                )}
                                <FontAwesome5Icon
                                  name={
                                    isExpanded ? 'chevron-up' : 'chevron-down'
                                  }
                                  size={16}
                                  color="#666"
                                />
                              </View>
                            </TouchableOpacity>

                            {/* <View style={styles.roomHeader}>
                              <Text style={styles.roomHeaderText}>Room Configuration {roomIndex + 1}</Text>
                              {values.rooms.length > 1 && (
                                <TouchableOpacity onPress={() => {
                                  Alert.alert('Remove Room', 'Are you sure you want to remove this room configuration?', 
                                    [
                                      {text : 'Cancel', style:'cancel'},
                                      {
                                        text:'Remove',
                                        style:'destructive',
                                        onPress : () => remove(roomIndex),
                                      },
                                    ]
                                  );
                                }}>
                                  <FontAwesome5Icon name="trash" size={16} color="#FF3B30" />
                                </TouchableOpacity>
                              )}
                            </View> */}

                            {isExpanded && (
                              <View>
                                <View style={styles.section}>
                                  <Text style={styles.sectionTitle}>
                                    Room Type
                                  </Text>
                                  <View>
                                    <FloatingDropdown
                                      label="select room type"
                                      icon="building"
                                      value={room.roomType}
                                      onValueChange={handleAutoSave(
                                        roomIndex,
                                        'roomType',
                                      )}
                                      items={roomTypeDropdown}
                                      error={
                                        roomTouched?.roomType &&
                                        roomErrors?.roomType
                                      }
                                      searchable
                                      showInfo
                                    />
                                  </View>
                                </View>
                                <View style={styles.section}>
                                  <Text style={styles.sectionTitle}>
                                    Floor Number
                                  </Text>
                                  <FormField
                                    icon="building"
                                    placeholder="Floor Number"
                                    value={room.floorNumber}
                                    onChangeText={handleAutoSave(
                                      roomIndex,
                                      'floorNumber',
                                    )}
                                    error={
                                      roomTouched?.floorNumber &&
                                      roomErrors?.floorNumber
                                    }
                                  />
                                </View>
                                <View style={styles.section}>
                                  <Text style={styles.sectionTitle}>
                                    Total Rooms
                                  </Text>
                                  <FormField
                                    icon="bed"
                                    placeholder="Number of Rooms"
                                    value={room.count}
                                    onChangeText={handleAutoSave(
                                      roomIndex,
                                      'count',
                                    )}
                                    error={
                                      roomTouched?.count && roomErrors?.count
                                    }
                                    keyboardType="numeric"
                                  />
                                </View>
                                <View style={styles.section}>
                                  <Text style={styles.sectionTitle}>
                                    Bed Type
                                  </Text>
                                  <View>
                                    <FloatingDropdown
                                      label="select bed type"
                                      icon="bed"
                                      value={room.bedType}
                                      onValueChange={handleAutoSave(
                                        roomIndex,
                                        'bedType',
                                      )}
                                      items={bedTypeDropdown}
                                      error={
                                        roomTouched?.bedType &&
                                        roomErrors?.bedType
                                      }
                                      searchable
                                      showInfo
                                    />
                                  </View>
                                </View>
                                <View style={styles.section}>
                                  <Text style={styles.sectionTitle}>
                                    Room View
                                  </Text>
                                  <View>
                                    <FloatingDropdown
                                      label="select room view"
                                      icon="border-all"
                                      value={room.roomView}
                                      onValueChange={handleAutoSave(
                                        roomIndex,
                                        'roomView',
                                      )}
                                      items={roomViewDropdown}
                                      error={
                                        roomTouched?.roomView &&
                                        roomErrors?.roomView
                                      }
                                      searchable
                                      showInfo
                                    />
                                  </View>
                                </View>
                                <View style={styles.section}>
                                  <Text style={styles.sectionTitle}>
                                    Smoking Allowed
                                  </Text>
                                  <View style={styles.switchContainer}>
                                    <FontAwesome5Icon
                                      name="smoking"
                                      size={18}
                                      color="#666"
                                      style={styles.switchIcon}
                                    />
                                    <View style={styles.switchRow}>
                                      <Switch
                                        value={room.smokingAllowed}
                                        onValueChange={handleSwitchChange(
                                          roomIndex,
                                          'smokingAllowed',
                                        )}
                                        trackColor={{
                                          false: '#E5E5E5',
                                          true: '#007AFF',
                                        }}
                                        thumbColor={
                                          room.smokingAllowed
                                            ? '#fff'
                                            : '#f4f3f4'
                                        }
                                      />
                                    </View>
                                  </View>
                                </View>
                                <View style={styles.section}>
                                  <Text style={styles.sectionTitle}>
                                    Do you provide extra bed
                                  </Text>
                                  <View style={styles.switchContainer}>
                                    <FontAwesome5Icon
                                      name="bed"
                                      size={18}
                                      color="#666"
                                      style={styles.switchIcon}
                                    />
                                    <View style={styles.switchRow}>
                                      <Switch
                                        value={room.extraBed}
                                        onValueChange={handleSwitchChange(
                                          roomIndex,
                                          'extraBed',
                                        )}
                                        trackColor={{
                                          false: '#E5E5E5',
                                          true: '#007AFF',
                                        }}
                                        thumbColor={
                                          room.extraBed ? '#fff' : '#f4f3f4'
                                        }
                                      />
                                    </View>
                                  </View>
                                </View>
                                <View style={styles.section}>
                                  <Text style={styles.sectionTitle}>
                                    Room Ocupancy
                                  </Text>
                                  <CounterInput
                                    label="Base Adults"
                                    value={Number(room.baseAdult || 1)}
                                    onChange={handleCounterChange(
                                      roomIndex,
                                      'baseAdult',
                                    )}
                                    error={
                                      roomTouched?.baseAdult &&
                                      roomErrors?.baseAdult
                                    }
                                  />
                                  <CounterInput
                                    label="Maximum Adults"
                                    value={Number(room.maximumAdult || 1)}
                                    onChange={handleCounterChange(
                                      roomIndex,
                                      'maximumAdult',
                                    )}
                                    error={
                                      roomTouched?.maximumAdult &&
                                      roomErrors?.maximumAdult
                                    }
                                  />
                                  <CounterInput
                                    label="Maximum Children"
                                    value={Number(room.maximumChildren || 1)}
                                    onChange={handleCounterChange(
                                      roomIndex,
                                      'maximumChildren',
                                    )}
                                    error={
                                      roomTouched?.maximumChildren &&
                                      roomErrors?.maximumChildren
                                    }
                                  />
                                  <CounterInput
                                    label="Maximum Occupancy"
                                    value={Number(room.maximumOccupancy || 1)}
                                    onChange={handleCounterChange(
                                      roomIndex,
                                      'maximumOccupancy',
                                    )}
                                    error={
                                      roomTouched?.maximumOccupancy &&
                                      roomErrors?.maximumOccupancy
                                    }
                                  />
                                </View>
                                <View style={styles.section}>
                                  <Text style={styles.sectionTitle}>
                                    Base Room Price
                                  </Text>
                                  <FormField
                                    icon="rupee-sign"
                                    placeholder="Base Rate (per night)"
                                    value={room.basePrice}
                                    onChangeText={handleAutoSave(
                                      roomIndex,
                                      'basePrice',
                                    )}
                                    error={
                                      roomTouched?.basePrice &&
                                      roomErrors?.basePrice
                                    }
                                  />
                                </View>
                                <View style={styles.section}>
                                  <Text style={styles.sectionTitle}>
                                    Extra Adult Charge (`{'>'}`= 18 years)
                                  </Text>
                                  <FormField
                                    icon="rupee-sign"
                                    placeholder="Extra Adult Charge"
                                    value={room.extraAdultCharge}
                                    onChangeText={handleAutoSave(
                                      roomIndex,
                                      'extraAdultCharge',
                                    )}
                                    error={
                                      roomTouched?.extraAdultCharge &&
                                      roomErrors?.extraAdultCharge
                                    }
                                  />
                                </View>
                                <View style={styles.section}>
                                  <Text style={styles.sectionTitle}>
                                    Charges for child(7 - 17 years)
                                  </Text>
                                  <FormField
                                    icon="rupee-sign"
                                    placeholder="Extra charges for child"
                                    value={room.extraChildCharge}
                                    onChangeText={handleAutoSave(
                                      roomIndex,
                                      'extraChildCharge',
                                    )}
                                    error={
                                      roomTouched?.extraChildCharge &&
                                      roomErrors?.extraChildCharge
                                    }
                                  />
                                </View>
                                <View style={styles.section}>
                                  <Text style={styles.sectionTitle}>
                                    Availability
                                  </Text>
                                  <TouchableOpacity
                                    onPress={() => setIsDatePickerOpen(true)}>
                                    <FormField
                                      icon="calendar"
                                      placeholder="Booking Open From"
                                      value={room.startDate}
                                      editable={false}
                                      onChangeText={handleAutoSave(
                                        roomIndex,
                                        'startDate',
                                      )}
                                      error={
                                        roomTouched?.startDate &&
                                        roomErrors?.startDate
                                      }
                                    />
                                  </TouchableOpacity>
                                  <DatePicker
                                    modal
                                    open={isDatePickerOpen}
                                    date={
                                      room.startDate
                                        ? new Date(room.startDate)
                                        : new Date()
                                    }
                                    mode="date"
                                    onConfirm={handleDateConfirm}
                                    onCancel={handleDateCancel}
                                    minimumDate={new Date()}
                                  />
                                </View>
                                <Text style={styles.sectionTitle}>
                                  Room Images
                                </Text>
                                {roomErrors?.image && roomTouched?.image && (
                                  <Text style={styles.errorText}>
                                    {roomErrors?.image}
                                  </Text>
                                )}
                                <TouchableOpacity
                                  style={styles.uploadBtn}
                                  onPress={() => pickImages(roomIndex)}>
                                  <Text style={styles.uploadBtnText}>
                                    Upload Room Images
                                  </Text>
                                </TouchableOpacity>
                                <FlatList
                                  horizontal
                                  data={room.image}
                                  keyExtractor={(item, index) =>
                                    `${item}-${index}`
                                  }
                                  renderItem={({item: uri}) => (
                                    <View
                                      style={styles.imageThumbnailContainer}>
                                      <Image
                                        source={{uri}}
                                        style={styles.imageThumbnail}
                                      />
                                      <TouchableOpacity
                                        onPress={() =>
                                          handleRemoveImage(roomIndex, uri)
                                        }
                                        style={styles.removeImageBtn}>
                                        <Text style={styles.removeImageText}>
                                          ×
                                        </Text>
                                      </TouchableOpacity>
                                    </View>
                                  )}
                                />
                              </View>
                            )}
                          </View>
                        );
                      })}
                      <TouchableOpacity
                        style={styles.addRoomBtn}
                        onPress={() => {
                          const newIndex = values.rooms.length;
                          push(defaultRoom);
                          const newExpandedRooms = {[newIndex]: true};
                          setExpandedRooms(newExpandedRooms);
                        }}>
                        <FontAwesome5Icon
                          name="plus"
                          size={20}
                          color="#007AFF"
                        />
                        <Text style={styles.addRoomBtnText}>
                          Add Another Room Type
                        </Text>
                      </TouchableOpacity>

                      <View style={styles.submitSection}>
                        <TouchableOpacity
                          style={styles.submitBtn}
                          onPress={handleSubmit}>
                          <Text style={styles.submitText}>Submit</Text>
                        </TouchableOpacity>
                      </View>
                    </>
                  )}
                </FieldArray>
              );
            }}
          </Formik>
        </ScrollView>
      </View>
    </>
  );
};

// const FormField = ({icon, error, ...props}) => (
//   <>
//     <View style={styles.inputRow}>
//       {icon && (
//         <FontAwesome5Icon
//           name={icon}
//           size={16}
//           color="#666"
//           style={styles.icon}
//         />
//       )}
//       <TextInput style={styles.input} {...props} />
//     </View>
//     {error && <Text style={styles.errorText}>{error}</Text>}
//   </>
// );

const CounterInput = ({
  label,
  value,
  onChange,
  error,
}: {
  label?: string;
  value: number;
  onChange: (value: number) => void;
  error?: string | false;
}) => {
  const increment = () => onChange(value + 1);
  const decrement = () => onChange(value > 1 ? value - 1 : 1);
  return (
    <View style={styles.feildContainer}>
      <View style={styles.counterRow}>
        <Text style={styles.counterLabel}>{label}</Text>
        <View style={styles.counterBox}>
          <TouchableOpacity onPress={decrement} style={styles.counterButton}>
            <Text style={styles.counterButtonText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.counterValue}>
            {value.toString().padStart(2, '0')}
          </Text>
          <TouchableOpacity onPress={increment} style={styles.counterButton}>
            <Text style={styles.counterButtonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const FormField = ({
  icon,
  error,
  style,
  ...props
}: {
  icon?: string;
  error?: string | false;
  style?: any;
  [key: string]: any;
}) => (
  <View style={styles.feildContainer}>
    <View style={[styles.inputContainer, style]}>
      {icon && (
        <FontAwesome5Icon
          name={icon}
          size={16}
          color="#666"
          style={styles.inputIcon}
        />
      )}
      <TextInput
        style={[
          styles.input,
          icon ? styles.inputWithIcon : styles.inputWithoutIcon,
        ]}
        placeholderTextColor="#999"
        {...props}
      />
    </View>
    {error && <Text style={styles.errorText}>{error}</Text>}
  </View>
);

export default RoomInfoScreen;
