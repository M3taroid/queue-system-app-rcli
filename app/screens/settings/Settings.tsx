import { Controller, FieldValues, useForm } from 'react-hook-form';
import { Alert, View } from 'react-native';
import { AppButton, AppHeader, AppInput, AppText } from '../../components';
import appStorage from '../../utils/AppStorage.ts';
import { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';

const Settings = () => {
  const navigation = useNavigation();

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    mode: 'onChange',
  });


  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', async () => {
      await getPrinterName();
    });
    return unsubscribe;
  }, [navigation]);

  const getPrinterName = async () => {
    const name = await appStorage.getStringItem('printer_name');
    setValue('printer_name', name ?? '');
  };


  const onSubmit = async (data: FieldValues) => {
    const printer_name = data.printer_name;

    await appStorage.setStringItem('printer_name', printer_name);

  };

  return (
    <View
      style={{ flex: 1, justifyContent: 'space-between', alignItems: 'center' }}
    >
      <AppHeader
        showBackIcon
        title="Paramettres"
      />

      <View style={{ width: '100%' }}>
        <Controller
          control={control}
          name="printer_name"
          render={({ field: { onChange, onBlur, value } }) => (
            <AppInput
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              label="Nom du Bluetooth"
              errorMessage={
                errors['printer_name']
                  ? errors['printer_name']?.message?.toString()
                  : ''
              }
            />
          )}
        />
      </View>

      <AppButton
        title="Valider"
        onPress={handleSubmit(onSubmit)}
      />
    </View>
  );
};

export default Settings;
