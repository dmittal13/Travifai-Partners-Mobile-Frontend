// components/Hotelier/AmenitiesFormComponent.tsx
import React, {useCallback} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import CheckBox from '@react-native-community/checkbox';
import {useDispatch, useSelector} from 'react-redux';
import {Formik} from 'formik';
import {useNavigation} from '@react-navigation/native';
import {RootState} from '../../store/dashboard/store';
import {setAmenities} from '../../store/dashboard/amenitiesSlice';
import {PRE_DEFINED_AMENITIES} from '../../utils/constants';
import {debounce} from '../../utils/debounce';
import CustomHeader from '../Hotelier/CustomHeader';

interface Props {
  categoryKey: keyof typeof PRE_DEFINED_AMENITIES;
  headerTitle: string;
  nextScreen?: string;
  customBackScreen?: string;
}

const AmenitiesFormComponent: React.FC<Props> = ({
  categoryKey,
  headerTitle,
  nextScreen,
  customBackScreen,
}) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const amenities = useSelector((state: RootState) => state.amenities);
  const categoryAmenities = PRE_DEFINED_AMENITIES[categoryKey];
  const initialValues = amenities[categoryKey] || {};

  const debouncedSave = useCallback(
    debounce(values => {
      dispatch(setAmenities({[categoryKey]: values}));
    }, 500),
    [],
  );

  return (
    <>
      <CustomHeader
        title={headerTitle}
        showBack
        customBackScreen={customBackScreen}
      />
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <Formik
            initialValues={initialValues}
            onSubmit={values =>
              dispatch(setAmenities({[categoryKey]: values}))
            }>
            {({values, setFieldValue}) => {
              const handleToggle = (amenity: string, subtype: string) => {
                const current = values[amenity] || [];

                let updated: string[];

                if (subtype.toLowerCase() === 'free') {
                  // Selecting "Free" deselects all others
                  updated = ['Free'];
                } else {
                  const withoutFree = current.filter(
                    item => item.toLowerCase() !== 'free',
                  );

                  if (current.includes(subtype)) {
                    // Deselecting current
                    updated = withoutFree.filter(item => item !== subtype);
                  } else {
                    // Add subtype and remove "Free" if present
                    updated = [...withoutFree, subtype];
                  }
                }

                const newValues = {...values, [amenity]: updated};
                setFieldValue(amenity, updated);
                debouncedSave(newValues);
              }; //please test ~ Samar

              return (
                <>
                  {Object.entries(categoryAmenities).map(
                    ([amenity, subtypes]) => (
                      <View key={amenity} style={styles.amenityBlock}>
                        <Text style={styles.amenityTitle}>{amenity}</Text>
                        {subtypes.map(subtype => (
                          <View key={subtype} style={styles.checkBoxRow}>
                            <CheckBox
                              value={
                                values[amenity]?.includes(subtype) || false
                              }
                              onValueChange={() =>
                                handleToggle(amenity, subtype)
                              }
                              tintColors={{
                                true: '#red',
                                false : '#ccc',
                              }}
                            />
                            <Text style={styles.subtypeLabel}>{subtype}</Text>
                          </View>
                        ))}
                      </View>
                    ),
                  )}
                  {nextScreen && (
                    <TouchableOpacity
                      style={styles.nextButton}
                      onPress={() => navigation.navigate(nextScreen as never)}>
                      <Text style={styles.nextText}>Next</Text>
                    </TouchableOpacity>
                  )}
                </>
              );
            }}
          </Formik>
        </ScrollView>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#fdeef2'},
  scrollContainer: {paddingBottom: 80, paddingHorizontal: 16},
  amenityBlock: {marginBottom: 10},
  amenityTitle: {fontSize: 16, fontWeight: '600', marginBottom: 4, marginTop : 5},
  checkBoxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginVertical: 4,
    borderRadius: 10,
  },
  subtypeLabel: {marginLeft: 10, fontSize: 15},
  nextButton: {
    backgroundColor: '#000',
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 10,
    marginTop: 20,
  },
  nextText: {color: '#fff', fontSize: 16, fontWeight: '600'},
});

export default AmenitiesFormComponent;
