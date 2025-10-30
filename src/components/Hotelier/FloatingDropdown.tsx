import React, {useState, useMemo} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  TextInput,
  FlatList,
  StyleSheet,
} from 'react-native';
import FontAwesome5Icon from 'react-native-vector-icons/FontAwesome5';

interface DropdownItem {
  label: string;
  value: string;
  description?: string;
}

interface FloatingDropdownProps {
  label: string;
  icon: string;
  value: string;
  onValueChange: (val: string) => void;
  items: DropdownItem[];
  error?: string | false;
  searchable?: boolean;
  showInfo?: boolean;
}

const FloatingDropdown: React.FC<FloatingDropdownProps> = ({
  label,
  icon,
  value,
  onValueChange,
  items,
  error,
  searchable = false,
  showInfo = false,
}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedDesc, setSelectedDesc] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    if (!searchable) return items;
    return items.filter(item =>
      item.label.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search, items, searchable]);

  const selectedItem = items.find(i => i.value === value);
  const selectedLabel = selectedItem?.label || '';

  return (
    <View>
      {/* Dropdown trigger */}
      <View style={styles.dropDown}>
        <View style={styles.icon}>
          {icon && (
            <FontAwesome5Icon
              name={icon}
              size={16}
              color="#666"
              style={styles.inputIcon}
            />
          )}
        </View>
        <TouchableOpacity
          style={styles.dropdownWrapper}
          onPress={() => setModalVisible(true)}>
          <Text style={{color: value ? '#000' : '#999', fontSize: 16}}>
            {selectedLabel || label}
          </Text>
          <FontAwesome5Icon name="chevron-down" size={14} color="#007AFF" />
        </TouchableOpacity>
      </View>

      {error && <Text style={styles.errorText}>{error}</Text>}

      {/* Info Description if enabled */}
      {showInfo && selectedItem?.description && (
        <View style={styles.descriptionBox}>
          <Text style={styles.descriptionText}>{selectedItem.description}</Text>
        </View>
      )}

      {/* Modal for dropdown list */}
      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {searchable && (
              <View style={styles.searchContainer}>
                <FontAwesome5Icon
                  name="search"
                  size={16}
                  color="#666"
                  style={styles.searchIcon}
                />
                <TextInput
                  placeholder="Search..."
                  value={search}
                  onChangeText={setSearch}
                  style={styles.searchInputWithIcon}
                  placeholderTextColor="#999"
                />
              </View>
            )}
            <FlatList
              data={filteredItems}
              keyExtractor={item => item.value}
              renderItem={({item}) => {
                const isSelected = item.value === value;
                return (
                  <TouchableOpacity
                    onPress={() => {
                      onValueChange(item.value);
                      setModalVisible(false);
                      setSearch('');
                      setSelectedDesc(null);
                    }}
                    style={[
                      styles.optionItem,
                      isSelected && styles.selectedItem,
                    ]}>
                    <Text style={styles.optionLabel}>{item.label}</Text>
                    {showInfo && item.description && (
                      <FontAwesome5Icon
                        name="info-circle"
                        size={16}
                        color="#888"
                        style={{marginLeft: 10}}
                      />
                    )}
                  </TouchableOpacity>
                );
              }}
            />
            <TouchableOpacity
              onPress={() => {
                setModalVisible(false);
                setSelectedDesc(null);
              }}
              style={styles.closeButton}>
              <Text style={styles.closeText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default FloatingDropdown;

const styles = StyleSheet.create({
  dropDown: {
    flexDirection: 'row',
    marginLeft: 30,
    paddingHorizontal: 16,
    marginRight: 10,
    alignItems: 'center',
    width: '90%', // Reduced by 5%
  },
  inputIcon: {
    color: '#666',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 50,
    marginRight: 2,
  },
  icon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  dropdownWrapper: {
    flexDirection : 'row',
    justifyContent : 'space-between',
    alignItems : 'center',
    width: '80%',
    marginBottom: 16,
    marginHorizontal: 10,
    borderBottomWidth: 1,
    borderColor: '#ccc',
    paddingVertical: 8,
  },
  errorText: {
    color: '#d00',
    marginLeft: 60,
    marginBottom: 10,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: '#00000077',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    maxHeight: '80%',
  },
  searchInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 10,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderBottomColor: '#eee',
    borderBottomWidth: 1,
    justifyContent: 'space-between',
  },
  optionLabel: {
    fontSize: 16,
    color: '#000', // Black text
  },
  selectedItem: {
    backgroundColor: '#FDEBED',
    borderRadius: 6,
  },
  closeButton: {
    marginTop: 12,
    alignSelf: 'center',
    backgroundColor: '#FF69B4',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  closeText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  descriptionBox: {
    marginLeft: 60,
    marginTop: 5,
    marginRight: 20,
  },
  descriptionText: {
    color: '#555',
    fontSize: 12,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInputWithIcon: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
});
