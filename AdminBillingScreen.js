import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Image,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
// 🌟 1. เพิ่มการ Import COLORS
import { COLORS } from "./theme"; 

export default function AdminBillingScreen({ setView }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("ทั้งหมด");

  const pendingSlips = [
    { id: "STUD-202401", amount: "฿ 12,500.00", datetime: "24 ต.ค. 2566 • 14:22", image: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=200&q=80" },
    { id: "STUD-202405", amount: "฿ 8,900.00", datetime: "24 ต.ค. 2566 • 15:05", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=200&q=80" },
    { id: "STUD-202412", amount: "฿ 45,000.00", datetime: "24 ต.ค. 2566 • 16:40", image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=200&q=80" },
  ];

  const billingRecords = [
    { id: "STUD-202401", amount: "฿ 12,500.00", method: "โอนเงินธนาคาร", icon: "account-balance", date: "24 ต.ค. 2566", status: "ยืนยันแล้ว", statusBg: COLORS.primaryContainer, statusColor: COLORS.onPrimaryContainer, canPrint: true },
    { id: "STUD-202422", amount: "฿ 5,200.00", method: "บัตรเครดิต", icon: "credit-card", date: "23 ต.ค. 2566", status: "รอดำเนินการ", statusBg: COLORS.surfaceContainer, statusColor: COLORS.onSurfaceVariant, canPrint: false },
    { id: "STUD-202398", amount: "฿ 28,000.00", method: "โอนเงินธนาคาร", icon: "account-balance", date: "22 ต.ค. 2566", status: "ยืนยันแล้ว", statusBg: COLORS.primaryContainer, statusColor: COLORS.onPrimaryContainer, canPrint: true },
  ];

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        
        {/* --- Header --- */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity style={styles.iconButton}>
              <MaterialIcons name="menu" size={28} color={COLORS.primary} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>การชำระเงิน</Text>
          </View>
          <View style={styles.headerRight}>
            <Image source={{ uri: "https://i.pravatar.cc/150?img=12" }} style={styles.profilePic} />
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          {/* --- Pending Verification --- */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>ตรวจสอบสลิป</Text>
                <Text style={styles.sectionSubtitle}>รายการโอนเงินที่รอการอนุมัติ</Text>
              </View>
              <TouchableOpacity><Text style={styles.seeAllText}>ดูทั้งหมด (12)</Text></TouchableOpacity>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.slipScroll}>
              {pendingSlips.map((slip, index) => (
                <View key={index} style={styles.slipCard}>
                  <View style={styles.slipImgContainer}>
                    <Image source={{ uri: slip.image }} style={styles.slipImg} />
                    <View style={styles.slipImgOverlay}><MaterialIcons name="zoom-in" size={24} color="#ffffff" /></View>
                  </View>
                  <View style={styles.slipInfo}>
                    <Text style={styles.slipId}>{slip.id}</Text>
                    <Text style={styles.slipAmount}>{slip.amount}</Text>
                    <Text style={styles.slipDate}>{slip.datetime}</Text>
                    <View style={styles.slipActions}>
                      <TouchableOpacity style={styles.approveBtn}>
                        <LinearGradient colors={[COLORS.primary, COLORS.secondary]} style={styles.approveGradient}>
                          <Text style={styles.approveText}>อนุมัติ</Text>
                        </LinearGradient>
                      </TouchableOpacity>
                      <TouchableOpacity style={styles.rejectBtn}><Text style={styles.rejectText}>ปฏิเสธ</Text></TouchableOpacity>
                    </View>
                  </View>
                </View>
              ))}
            </ScrollView>
          </View>

          {/* --- Billing List --- */}
          <View style={[styles.section, { marginBottom: 60 }]}>
            <Text style={[styles.sectionTitle, { marginBottom: 12 }]}>ตารางบิล (Billing)</Text>
            
            <View style={styles.filterTabs}>
              {["ทั้งหมด", "สำเร็จ", "ล้มเหลว"].map((tab) => (
                <TouchableOpacity key={tab} style={[styles.tab, activeFilter === tab && styles.tabActive]} onPress={() => setActiveFilter(tab)}>
                  <Text style={[styles.tabText, activeFilter === tab && styles.tabTextActive]}>{tab}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.searchRow}>
              <View style={styles.searchContainer}>
                <MaterialIcons name="search" size={20} color={COLORS.outline} style={styles.searchIcon} />
                <TextInput style={styles.searchInput} placeholder="ค้นหาด้วยรหัสนักเรียน..." placeholderTextColor={COLORS.outline} value={searchQuery} onChangeText={setSearchQuery} />
              </View>
              <TouchableOpacity style={styles.filterIconButton}><MaterialIcons name="filter-list" size={24} color={COLORS.onSurface} /></TouchableOpacity>
            </View>

            <View style={styles.billingList}>
              {billingRecords.map((bill, index) => (
                <View key={index} style={styles.billingCard}>
                  <View style={styles.billHeader}>
                    <Text style={styles.billId}>{bill.id}</Text>
                    <View style={[styles.statusBadge, { backgroundColor: bill.statusBg }]}><Text style={[styles.statusText, { color: bill.statusColor }]}>{bill.status}</Text></View>
                  </View>
                  <View style={styles.billBody}>
                    <Text style={styles.billAmount}>{bill.amount}</Text>
                    <View style={styles.billMethodRow}>
                      <MaterialIcons name={bill.icon} size={18} color={COLORS.primary} />
                      <Text style={styles.billMethod}>{bill.method}</Text>
                      <Text style={styles.billDate}> • {bill.date}</Text>
                    </View>
                  </View>
                  <View style={styles.billFooter}>
                    {bill.canPrint ? (
                      <TouchableOpacity style={styles.printBtn}>
                        <LinearGradient colors={[COLORS.primary, COLORS.secondary]} style={styles.printGradient}><Text style={styles.printText}>ออกใบเสร็จ</Text></LinearGradient>
                      </TouchableOpacity>
                    ) : (
                      <View style={styles.printBtnDisabled}><Text style={styles.printTextDisabled}>ออกใบเสร็จ</Text></View>
                    )}
                  </View>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>

        <TouchableOpacity style={styles.fabBtn} activeOpacity={0.9}>
          <LinearGradient colors={[COLORS.primary, COLORS.secondary]} style={styles.fabGradient}><MaterialIcons name="add" size={32} color="#ffffff" /></LinearGradient>
        </TouchableOpacity>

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
          <TouchableOpacity style={styles.navItemActive}>
            <MaterialIcons name="payments" size={24} color={COLORS.secondary} />
            <Text style={styles.navTextActive}>จ่าย</Text>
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
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 20, paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: "rgba(234, 224, 226, 0.5)", backgroundColor: COLORS.background },
  headerLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  iconButton: { padding: 4 },
  headerTitle: { fontSize: 22, fontWeight: "900", color: COLORS.primary },
  profilePic: { width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: "rgba(167, 51, 85, 0.2)" },
  scrollContent: { padding: 20, paddingBottom: 120 },
  section: { marginBottom: 32 },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 16 },
  sectionTitle: { fontSize: 22, fontWeight: "900", color: COLORS.onSurface },
  sectionSubtitle: { fontSize: 12, color: COLORS.onSurfaceVariant, marginTop: 2 },
  seeAllText: { fontSize: 12, fontWeight: "bold", color: COLORS.secondary },
  slipScroll: { overflow: "visible" },
  slipCard: { flexDirection: "row", backgroundColor: "white", padding: 12, borderRadius: 16, marginRight: 16, width: 280, borderWidth: 1, borderColor: "rgba(214, 194, 196, 0.3)", elevation: 2 },
  slipImgContainer: { width: 70, height: 90, borderRadius: 12, overflow: "hidden", backgroundColor: COLORS.surfaceVariant, position: "relative" },
  slipImg: { width: "100%", height: "100%" },
  slipImgOverlay: { position: "absolute", inset: 0, backgroundColor: "rgba(167, 51, 85, 0.1)", justifyContent: "center", alignItems: "center" },
  slipInfo: { flex: 1, paddingLeft: 12, justifyContent: "center" },
  slipId: { fontSize: 14, fontWeight: "bold", color: COLORS.onSurface },
  slipAmount: { fontSize: 16, fontWeight: "900", color: COLORS.secondary, marginVertical: 2 },
  slipDate: { fontSize: 10, color: COLORS.outline, marginBottom: 8 },
  slipActions: { flexDirection: "row", gap: 8 },
  approveBtn: { flex: 1, borderRadius: 8, overflow: "hidden" },
  approveGradient: { paddingVertical: 6, alignItems: "center" },
  approveText: { color: "white", fontSize: 11, fontWeight: "bold" },
  rejectBtn: { backgroundColor: COLORS.surfaceContainer, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, justifyContent: "center" },
  rejectText: { color: COLORS.onSurfaceVariant, fontSize: 11, fontWeight: "bold" },
  filterTabs: { flexDirection: "row", gap: 16, marginBottom: 16 },
  tab: { paddingBottom: 6, borderBottomWidth: 2, borderBottomColor: "transparent" },
  tabActive: { borderBottomColor: COLORS.secondary },
  tabText: { fontSize: 14, fontWeight: "600", color: COLORS.outline },
  tabTextActive: { color: COLORS.secondary, fontWeight: "900" },
  searchRow: { flexDirection: "row", gap: 12, marginBottom: 16 },
  searchContainer: { flex: 1, flexDirection: "row", alignItems: "center", backgroundColor: COLORS.surfaceContainerLow, borderRadius: 30, paddingHorizontal: 16, height: 48 },
  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, fontSize: 14, color: COLORS.onSurface },
  filterIconButton: { width: 48, height: 48, borderRadius: 24, backgroundColor: COLORS.surfaceContainer, justifyContent: "center", alignItems: "center" },
  billingList: { gap: 12 },
  billingCard: { backgroundColor: "white", borderRadius: 16, padding: 16, borderWidth: 1, borderColor: "rgba(214, 194, 196, 0.3)", elevation: 1 },
  billHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  billId: { fontSize: 13, fontWeight: "bold", color: COLORS.onSurface },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  statusText: { fontSize: 10, fontWeight: "bold", textTransform: "uppercase" },
  billBody: { marginBottom: 16 },
  billAmount: { fontSize: 20, fontWeight: "900", color: COLORS.onSurface, marginBottom: 6 },
  billMethodRow: { flexDirection: "row", alignItems: "center" },
  billMethod: { fontSize: 13, fontWeight: "600", color: COLORS.onSurfaceVariant, marginLeft: 6 },
  billDate: { fontSize: 12, color: COLORS.outline },
  billFooter: { alignItems: "flex-end", borderTopWidth: 1, borderTopColor: "rgba(214, 194, 196, 0.2)", paddingTop: 12 },
  printBtn: { borderRadius: 10, overflow: "hidden" },
  printGradient: { paddingHorizontal: 16, paddingVertical: 8, alignItems: "center" },
  printText: { color: "white", fontSize: 12, fontWeight: "bold" },
  printBtnDisabled: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 10, borderWidth: 1, borderColor: COLORS.outline, opacity: 0.5 },
  printTextDisabled: { color: COLORS.outline, fontSize: 12, fontWeight: "bold" },
  fabBtn: { position: "absolute", bottom: 100, right: 20, zIndex: 40, elevation: 8 },
  fabGradient: { width: 56, height: 56, borderRadius: 28, alignItems: "center", justifyContent: "center" },
  bottomNav: { position: "absolute", bottom: 0, left: 0, right: 0, flexDirection: "row", justifyContent: "space-around", alignItems: "center", backgroundColor: "rgba(255, 248, 248, 0.95)", borderTopLeftRadius: 32, borderTopRightRadius: 32, paddingBottom: 24, paddingTop: 12, elevation: 20 },
  navItemActive: { alignItems: "center", backgroundColor: COLORS.surfaceContainer, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 16 },
  navTextActive: { fontSize: 10, fontWeight: "bold", color: COLORS.secondary, marginTop: 4 },
  navItem: { alignItems: "center", opacity: 0.7 },
  navText: { fontSize: 10, fontWeight: "bold", color: COLORS.outline, marginTop: 4 },
});