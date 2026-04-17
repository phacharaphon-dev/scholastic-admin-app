import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Image,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
// 🌟 เพิ่มการ Import COLORS (ตรวจสอบ path ให้ถูกต้อง)
import { COLORS } from "./theme"; 

export default function AdminSettingsScreen({ setView }) {
  const [is2FAEnabled, setIs2FAEnabled] = useState(true);

  const auditLogs = [
    { id: 1, user: "แอดมิน A", action: "แก้ไข", target: "CPE407", desc: "อัปเดตข้อมูลเมตาของหลักสูตร", time: "10:30 น.", date: "วันนี้", icon: "edit", iconColor: COLORS.primary, iconBg: "rgba(123, 84, 85, 0.1)" },
    { id: 2, user: "ระบบ", action: "ลงทะเบียน", target: "ผู้ใช้ #892", desc: "การลงทะเบียนใหม่", time: "09:15 น.", date: "วันนี้", icon: "person-add", iconColor: COLORS.secondary, iconBg: "rgba(168, 45, 104, 0.1)" },
    { id: 3, user: "เจ้าหน้าที่ภัณฑารักษ์", action: "รีเซ็ต", target: "ข้อมูล API", desc: "อัปเดตความปลอดภัย", time: "เมื่อวานนี้", date: "23:45 น.", icon: "lock-reset", iconColor: COLORS.error, iconBg: "rgba(186, 26, 26, 0.1)" },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.bgDecoration} />
      <SafeAreaView style={styles.safeArea}>
        {/* --- Header --- */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity style={styles.iconButton}>
              <MaterialIcons name="menu" size={28} color={COLORS.primary} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>ตั้งค่า</Text>
          </View>
          <View style={styles.headerRight}>
            <Image source={{ uri: "https://i.pravatar.cc/150?img=16" }} style={styles.profilePic} />
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* --- Hero Section --- */}
          <View style={styles.heroSection}>
            <View>
              <Text style={styles.heroTitle}>ตั้งค่าระบบ</Text>
              <Text style={styles.heroDesc}>ปรับแต่งสภาพแวดล้อมดิจิทัล</Text>
            </View>
            <View style={styles.statusBadge}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>สถานะระบบ: ปกติ</Text>
            </View>
          </View>

          {/* --- 2FA Settings Card --- */}
          <View style={styles.securityCard}>
            <View style={styles.securityIconBox}>
              <MaterialIcons name="security" size={24} color={COLORS.secondary} />
            </View>
            <Text style={styles.securityTitle}>การยืนยันตัวตนสองชั้น</Text>
            <Text style={styles.securityDesc}>เพิ่มการป้องกันชั้นที่สองให้กับบัญชีผู้ใช้ของคุณ</Text>
            <View style={styles.toggleContainer}>
              <Text style={styles.toggleLabel}>{is2FAEnabled ? "เปิดการป้องกัน" : "ปิดการป้องกัน"}</Text>
              <TouchableOpacity 
                style={[styles.toggleTrack, is2FAEnabled ? styles.trackActive : styles.trackInactive]}
                onPress={() => setIs2FAEnabled(!is2FAEnabled)}
              >
                <View style={[styles.toggleThumb, is2FAEnabled ? styles.thumbActive : styles.thumbInactive]} />
              </TouchableOpacity>
            </View>
          </View>

          {/* --- Audit Logs Section --- */}
          <View style={styles.auditSection}>
            <View style={styles.auditHeader}>
              <Text style={styles.sectionTitle}>บันทึกกิจกรรม</Text>
              <TouchableOpacity><MaterialIcons name="refresh" size={24} color={COLORS.outline} /></TouchableOpacity>
            </View>
            <View style={styles.auditList}>
              {auditLogs.map((log) => (
                <View key={log.id} style={styles.auditItem}>
                  <View style={styles.auditLeft}>
                    <View style={[styles.auditIconBox, { backgroundColor: log.iconBg }]}>
                      <MaterialIcons name={log.icon} size={16} color={log.iconColor} />
                    </View>
                    <View>
                      <Text style={styles.auditActionTitle}>{log.user} {log.action}</Text>
                      <Text style={styles.auditActionDesc}>{log.desc}</Text>
                    </View>
                  </View>
                  <View style={styles.auditRight}>
                    <Text style={styles.auditTime}>{log.time}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>

        {/* --- Bottom Navigation --- */}
        <View style={styles.bottomNav}>
          <TouchableOpacity style={styles.navItem} onPress={() => setView("DASHBOARD")}>
            <MaterialIcons name="dashboard" size={24} color={COLORS.outline} />
            <Text style={styles.navText}>หลัก</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem} onPress={() => setView("COURSE")}>
            <MaterialIcons name="auto-stories" size={24} color={COLORS.outline} />
            <Text style={styles.navText}>วิชา</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem} onPress={() => setView("USER")}>
            <MaterialIcons name="group" size={24} color={COLORS.outline} />
            <Text style={styles.navText}>ผู้ใช้</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem} onPress={() => setView("BILLING")}>
            <MaterialIcons name="payments" size={24} color={COLORS.outline} />
            <Text style={styles.navText}>จ่าย</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItemActive}>
            <MaterialIcons name="settings" size={24} color={COLORS.secondary} />
            <Text style={styles.navTextActive}>ตั้งค่า</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  bgDecoration: { position: "absolute", top: "50%", left: "50%", transform: [{ translateX: -200 }, { translateY: -350 }], width: 400, height: 700, backgroundColor: COLORS.primaryContainer, opacity: 0.15, borderRadius: 200 },
  safeArea: { flex: 1 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 20, paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: "rgba(234, 224, 226, 0.5)", backgroundColor: COLORS.background },
  headerLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  headerTitle: { fontSize: 22, fontWeight: "900", color: COLORS.primary },
  profilePic: { width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: "rgba(123, 84, 85, 0.2)" },
  scrollContent: { padding: 20, paddingBottom: 120 },
  heroSection: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 24 },
  heroTitle: { fontSize: 32, fontWeight: "900", color: COLORS.onSurface },
  heroDesc: { fontSize: 14, color: COLORS.onSurfaceVariant },
  statusBadge: { flexDirection: "row", alignItems: "center", backgroundColor: COLORS.surfaceContainer, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, gap: 8 },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.success },
  statusText: { fontSize: 10, fontWeight: "bold", color: COLORS.onSurfaceVariant },
  securityCard: { backgroundColor: "rgba(255, 255, 255, 0.7)", padding: 24, borderRadius: 16, marginBottom: 24 },
  securityIconBox: { width: 48, height: 48, backgroundColor: "white", borderRadius: 16, justifyContent: "center", alignItems: "center", marginBottom: 16 },
  securityTitle: { fontSize: 18, fontWeight: "bold", color: COLORS.onSurface },
  securityDesc: { fontSize: 13, color: COLORS.onSurfaceVariant, marginBottom: 24 },
  toggleContainer: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", backgroundColor: "white", padding: 16, borderRadius: 16 },
  toggleLabel: { fontSize: 11, fontWeight: "bold", color: COLORS.secondary },
  toggleTrack: { width: 48, height: 24, borderRadius: 12, padding: 2, justifyContent: "center" },
  trackActive: { backgroundColor: COLORS.secondary },
  trackInactive: { backgroundColor: COLORS.outline },
  toggleThumb: { width: 20, height: 20, borderRadius: 10, backgroundColor: "white" },
  thumbActive: { alignSelf: "flex-end" },
  thumbInactive: { alignSelf: "flex-start" },
  auditSection: { backgroundColor: COLORS.surfaceContainer, padding: 20, borderRadius: 16 },
  auditHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: "bold", color: COLORS.onSurface },
  auditItem: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: "rgba(214, 194, 196, 0.3)" },
  auditLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  auditIconBox: { width: 36, height: 36, borderRadius: 18, justifyContent: "center", alignItems: "center" },
  auditActionTitle: { fontSize: 13, fontWeight: "bold" },
  auditActionDesc: { fontSize: 10, color: COLORS.onSurfaceVariant },
  auditTime: { fontSize: 11, fontWeight: "bold", color: COLORS.secondary },
  bottomNav: { position: "absolute", bottom: 0, left: 0, right: 0, flexDirection: "row", justifyContent: "space-around", alignItems: "center", backgroundColor: "rgba(255, 248, 248, 0.95)", borderTopLeftRadius: 32, borderTopRightRadius: 32, paddingBottom: 24, paddingTop: 12, elevation: 20 },
  navItemActive: { alignItems: "center", backgroundColor: COLORS.surfaceContainer, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 16 },
  navTextActive: { fontSize: 10, fontWeight: "bold", color: COLORS.secondary, marginTop: 4 },
  navItem: { alignItems: "center", opacity: 0.7 },
  navText: { fontSize: 10, fontWeight: "bold", color: COLORS.outline, marginTop: 4 },
});