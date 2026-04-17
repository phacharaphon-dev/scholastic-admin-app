import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Image,
  Dimensions,
  Platform,
  StatusBar
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS } from "./theme"; // ดึงค่าสีจากไฟล์ theme.js ที่คุณสร้างไว้

const { width } = Dimensions.get("window");

export default function AdminDashboardScreen({ setView }) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={styles.safeArea}>
        
        {/* --- TopAppBar --- */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity style={styles.menuButton}>
              <MaterialIcons name="menu" size={28} color={COLORS.onSurface} />
            </TouchableOpacity>
            <View>
              <Text style={styles.headerTitle}>แผงควบคุม</Text>
              <Text style={styles.headerSubtitle}>SCHOLASTIC ADMIN</Text>
            </View>
          </View>
          <View style={styles.profileWrapper}>
            <Image
              source={{ uri: "https://i.pravatar.cc/150?img=11" }}
              style={styles.profilePic}
            />
          </View>
        </View>

        <ScrollView 
          contentContainerStyle={styles.scrollContent} 
          showsVerticalScrollIndicator={false}
        >
          
          {/* --- Compact Key Metrics (3 คอลัมน์) --- */}
          <View style={styles.metricsGrid}>
            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>วันนี้</Text>
              <Text style={[styles.metricValue, { color: COLORS.secondary }]}>42</Text>
              <View style={styles.trendRow}>
                <MaterialIcons name="trending-up" size={12} color="#16a34a" />
                <Text style={styles.trendText}>+12%</Text>
              </View>
            </View>

            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>รายได้ (ล้าน)</Text>
              <Text style={styles.metricValue}>0.84</Text>
              <Text style={styles.metricSubLabel}>เป้าสัปดาห์</Text>
            </View>

            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>รออนุมัติ</Text>
              <Text style={[styles.metricValue, { color: COLORS.primary }]}>5</Text>
              <Text style={styles.metricSubLabel}>รายการ</Text>
            </View>
          </View>

          {/* --- Shortcut Menu Grid (เมนูทางลัด) --- */}
          <View style={styles.shortcutSection}>
            <Text style={styles.sectionTitle}>เมนูทางลัด</Text>
            <View style={styles.shortcutGrid}>
              
              {/* ปุ่มที่ 1: จัดการการลงทะเบียน */}
              <TouchableOpacity 
                style={styles.actionCardPrimary} 
                onPress={() => setView("USER")}
              >
                <View style={styles.iconBoxPrimary}>
                  <MaterialIcons name="how-to-reg" size={24} color="white" />
                </View>
                <View>
                  <Text style={styles.actionTitlePrimary}>จัดการการ{"\n"}ลงทะเบียน</Text>
                  <Text style={styles.actionDescPrimary}>ตรวจสอบ & อนุมัติ</Text>
                </View>
              </TouchableOpacity>

              {/* ปุ่มที่ 2: จัดการรายชื่อนักศึกษา */}
              <TouchableOpacity style={styles.actionCardSecondary} onPress={() => setView("USER")}>
                <View style={styles.iconBoxSecondary}>
                  <MaterialIcons name="group" size={24} color={COLORS.secondary} />
                </View>
                <View>
                  <Text style={styles.actionTitleSecondary}>จัดการรายชื่อ{"\n"}นักศึกษา</Text>
                  <Text style={styles.actionDescSecondary}>ฐานข้อมูลหลัก</Text>
                </View>
              </TouchableOpacity>

              {/* ปุ่มที่ 3: จัดการรายวิชา */}
              <TouchableOpacity style={styles.actionCardSecondary} onPress={() => setView("COURSE")}>
                <View style={styles.iconBoxSecondary}>
                  <MaterialIcons name="auto-stories" size={24} color={COLORS.secondary} />
                </View>
                <View>
                  <Text style={styles.actionTitleSecondary}>จัดการ{"\n"}รายวิชา</Text>
                  <Text style={styles.actionDescSecondary}>หลักสูตร & ตาราง</Text>
                </View>
              </TouchableOpacity>

              {/* ปุ่มที่ 4: การชำระเงิน */}
              <TouchableOpacity style={styles.actionCardSecondary} onPress={() => setView("BILLING")}>
                <View style={styles.iconBoxSecondary}>
                  <MaterialIcons name="payments" size={24} color={COLORS.secondary} />
                </View>
                <View>
                  <Text style={styles.actionTitleSecondary}>การชำระเงิน</Text>
                  <Text style={styles.actionDescSecondary}>ประวัติ & สลิป</Text>
                </View>
              </TouchableOpacity>

            </View>
          </View>

          {/* --- System Activity (สถานะระบบ) --- */}
          <View style={styles.systemStatus}>
            <View style={styles.statusLeft}>
              <View style={styles.pingWrapper}>
                <View style={styles.pingOuter} />
                <View style={styles.pingInner} />
              </View>
              <Text style={styles.statusText}>ระบบปกติดี (Latency 24ms)</Text>
            </View>
            <Text style={styles.refreshText}>รีเฟรชล่าสุด 14:20</Text>
          </View>

        </ScrollView>

        {/* --- Bottom Navigation --- */}
        <View style={styles.bottomNav}>
          <TouchableOpacity style={styles.navItemActive}>
            <View style={styles.navIconActive}>
              <MaterialIcons name="dashboard" size={24} color={COLORS.secondary} />
            </View>
            <Text style={styles.navTextActive}>หลัก</Text>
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

          <TouchableOpacity style={styles.navItem} onPress={() => setView("SETTINGS")}>
            <MaterialIcons name="settings" size={24} color={COLORS.outline} />
            <Text style={styles.navText}>ตั้งค่า</Text>
          </TouchableOpacity>
        </View>

      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  safeArea: { flex: 1 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: Platform.OS === "android" ? 40 : 10,
    paddingBottom: 16,
  },
  headerLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  menuButton: { padding: 4 },
  headerTitle: { fontSize: 20, fontWeight: "900", color: COLORS.onSurface },
  headerSubtitle: { fontSize: 10, fontWeight: "bold", color: COLORS.secondary, letterSpacing: 1 },
  profileWrapper: { width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: "rgba(210, 54, 105, 0.2)", overflow: "hidden" },
  profilePic: { width: "100%", height: "100%" },

  scrollContent: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 120 },

  // Metrics
  metricsGrid: { flexDirection: "row", gap: 10, marginBottom: 24 },
  metricCard: {
    flex: 1,
    backgroundColor: "rgba(255, 255, 255, 0.7)",
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.5)",
    alignItems: "center",
    elevation: 2,
  },
  metricLabel: { fontSize: 9, fontWeight: "bold", color: COLORS.onSurfaceVariant, marginBottom: 4 },
  metricValue: { fontSize: 22, fontWeight: "900", color: COLORS.onSurface },
  trendRow: { flexDirection: "row", alignItems: "center", gap: 2, marginTop: 4 },
  trendText: { fontSize: 8, fontWeight: "bold", color: "#16a34a" },
  metricSubLabel: { fontSize: 8, color: "rgba(81, 67, 69, 0.6)", marginTop: 4 },

  // Shortcut Menu
  shortcutSection: { marginBottom: 24 },
  sectionTitle: { fontSize: 14, fontWeight: "bold", color: COLORS.onSurface, marginBottom: 16 },
  shortcutGrid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  
  actionCardPrimary: {
    width: (width - 60) / 2,
    height: 150,
    backgroundColor: COLORS.primary,
    borderRadius: 24,
    padding: 16,
    justifyContent: "space-between",
    elevation: 4,
  },
  iconBoxPrimary: { width: 36, height: 36, backgroundColor: "rgba(255, 255, 255, 0.2)", borderRadius: 10, alignItems: "center", justifyContent: "center" },
  actionTitlePrimary: { fontSize: 13, fontWeight: "bold", color: "white" },
  actionDescPrimary: { fontSize: 9, color: "rgba(255, 255, 255, 0.8)", marginTop: 4 },

  actionCardSecondary: {
    width: (width - 60) / 2,
    height: 150,
    backgroundColor: "white",
    borderRadius: 24,
    padding: 16,
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "rgba(214, 194, 196, 0.2)",
    elevation: 1,
  },
  iconBoxSecondary: { width: 36, height: 36, backgroundColor: COLORS.surfaceVariant, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  actionTitleSecondary: { fontSize: 13, fontWeight: "bold", color: COLORS.onSurface },
  actionDescSecondary: { fontSize: 9, color: "rgba(143, 77, 87, 0.6)", marginTop: 4 },

  // System Status
  systemStatus: {
    backgroundColor: "rgba(255, 255, 255, 0.4)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.6)",
    padding: 12,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  statusLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  pingWrapper: { width: 8, height: 8, justifyContent: "center", alignItems: "center" },
  pingInner: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#22c55e" },
  pingOuter: { position: "absolute", width: 10, height: 10, borderRadius: 5, backgroundColor: "#22c55e", opacity: 0.4 },
  statusText: { fontSize: 10, fontWeight: "bold", color: COLORS.onSurfaceVariant },
  refreshText: { fontSize: 10, fontWeight: "bold", color: COLORS.secondary },

  // Bottom Nav
  bottomNav: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    paddingBottom: 25,
    paddingTop: 10,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    borderTopWidth: 1,
    borderColor: "rgba(214, 194, 196, 0.15)",
    elevation: 15,
  },
  navItem: { alignItems: "center", opacity: 0.4 },
  navItemActive: { alignItems: "center" },
  navIconActive: { backgroundColor: "rgba(210, 54, 105, 0.1)", padding: 6, borderRadius: 12, marginBottom: 2 },
  navTextActive: { fontSize: 9, fontWeight: "900", color: COLORS.secondary },
  navText: { fontSize: 9, fontWeight: "bold", color: COLORS.outline, marginTop: 4 },
});