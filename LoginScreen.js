import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  SafeAreaView, 
  StyleSheet, 
  Image,
  Dimensions,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons'; 
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

export default function LoginScreen({ onLogin, loading }) {
  const [sid, setSid] = useState('');
  const [pw, setPw] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <LinearGradient colors={['#fff8f8', '#fbf1f3', '#f0bebe']} style={styles.container}>
      {/* Decorative Elements */}
      <View style={styles.decorCircleTop} />
      <View style={styles.decorCircleBottom} />

      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.innerContainer}
        >
          {/* Logo Section */}
          <View style={styles.logoContainer}>
            <LinearGradient 
              colors={['#7b5455', '#a73355']} 
              style={styles.logoBox}
            >
              <MaterialIcons name="menu-book" size={40} color="white" />
            </LinearGradient>
            <Text style={styles.appName}>Scholastic Curator</Text>
            <Text style={styles.appSubName}>Academic Excellence Portal</Text>
          </View>

          {/* Header Section */}
          <View style={styles.headerTextContainer}>
            <Text style={styles.loginTitle}>เข้าสู่ระบบ</Text>
            <View style={styles.titleDivider} />
          </View>

          {/* Form Section */}
          <View style={styles.formContainer}>
            {/* Student ID */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>รหัสนักศึกษา</Text>
              <View style={styles.inputWrapper}>
                <MaterialIcons name="badge" size={20} color="rgba(131, 115, 117, 0.6)" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Student ID"
                  placeholderTextColor="#83737580"
                  value={sid}
                  onChangeText={setSid}
                  keyboardType="number-pad"
                />
              </View>
            </View>

            {/* Password */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>รหัสผ่าน</Text>
              <View style={styles.inputWrapper}>
                <MaterialIcons name="lock" size={20} color="rgba(131, 115, 117, 0.6)" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Password"
                  placeholderTextColor="#83737580"
                  secureTextEntry={!showPassword}
                  value={pw}
                  onChangeText={setPw}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <MaterialIcons 
                    name={showPassword ? "visibility" : "visibility-off"} 
                    size={20} 
                    color="rgba(131, 115, 117, 0.6)" 
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Forgot Password */}
            <TouchableOpacity style={styles.forgotBtn}>
              <Text style={styles.forgotText}>ลืมรหัสผ่าน?</Text>
            </TouchableOpacity>

            {/* Login Button */}
            <TouchableOpacity 
              activeOpacity={0.8}
              onPress={() => onLogin(sid, pw)}
              disabled={loading}
            >
              <LinearGradient 
                colors={['#7b5455', '#a73355']} 
                style={styles.loginButton}
              >
                <Text style={styles.loginButtonText}>เข้าสู่ระบบ</Text>
                <MaterialIcons name="arrow-forward" size={20} color="white" />
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <TouchableOpacity style={styles.helpBtn}>
              <MaterialIcons name="help-outline" size={16} color="#514345" />
              <Text style={styles.helpText}>
                มีปัญหาในการเข้าสู่ระบบ? <Text style={styles.contactText}>ติดต่อฝ่ายทะเบียน</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  innerContainer: { flex: 1, paddingHorizontal: 32, alignItems: 'center' },
  
  // Decorative
  decorCircleTop: { position: 'absolute', top: -50, right: -50, width: 256, height: 256, backgroundColor: 'rgba(167, 51, 85, 0.1)', borderRadius: 128 },
  decorCircleBottom: { position: 'absolute', bottom: '10%', left: -30, width: 192, height: 192, backgroundColor: 'rgba(123, 84, 85, 0.1)', borderRadius: 96 },

  // Logo
  logoContainer: { marginTop: 80, alignItems: 'center' },
  logoBox: { width: 80, height: 80, borderRadius: 20, justifyContent: 'center', alignItems: 'center', transform: [{ rotate: '-3deg' }], elevation: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.2, shadowRadius: 10 },
  appName: { fontSize: 24, fontWeight: '800', color: '#1f1a1c', marginTop: 24, letterSpacing: -0.5 },
  appSubName: { fontSize: 10, color: '#514345', fontWeight: '600', textTransform: 'uppercase', letterSpacing: 2, opacity: 0.7 },

  // Header
  headerTextContainer: { alignSelf: 'flex-start', marginTop: 60, width: '100%' },
  loginTitle: { fontSize: 30, fontWeight: 'bold', color: '#1f1a1c' },
  titleDivider: { width: 48, height: 4, backgroundColor: '#a73355', borderRadius: 2, marginTop: 8 },

  // Form
  formContainer: { width: '100%', marginTop: 40, gap: 24 },
  inputGroup: { gap: 8 },
  label: { fontSize: 10, fontWeight: 'bold', color: '#514345', textTransform: 'uppercase', letterSpacing: 1, marginLeft: 4 },
  inputWrapper: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: 'rgba(255, 255, 255, 0.8)', 
    borderRadius: 16, 
    paddingHorizontal: 16, 
    height: 56,
    borderWidth: 1,
    borderColor: 'rgba(214, 194, 196, 0.2)'
  },
  inputIcon: { marginRight: 12 },
  input: { flex: 1, color: '#1f1a1c', fontSize: 16 },
  
  forgotBtn: { alignSelf: 'flex-end' },
  forgotText: { color: '#a73355', fontSize: 12, fontWeight: '600' },

  loginButton: { 
    flexDirection: 'row', 
    height: 64, 
    borderRadius: 16, 
    justifyContent: 'center', 
    alignItems: 'center', 
    gap: 12,
    marginTop: 16,
    elevation: 8,
    shadowColor: '#a73355',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 24
  },
  loginButtonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },

  // Footer
  footer: { marginTop: 'auto', marginBottom: 40 },
  helpBtn: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  helpText: { fontSize: 12, color: 'rgba(81, 67, 69, 0.7)' },
  contactText: { color: '#a73355', fontWeight: 'bold' }
});