import React, { useState } from "react";
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, TextInput, Image } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS } from "./theme"; 

export default function AdminUserScreen({ setView }) {
  const [searchQuery, setSearchQuery] = useState("");

  const userData = [
    { id: "66000320", name: "อบัสดรูน แมหะ", faculty: "จดหมายเหตุ", status: "สำเร็จ", avatar: "https://i.pravatar.cc/150?img=1" },
    { id: "66014266", name: "ณัฐเศรษฐ์ มีสมสินธุ์", faculty: "มนุษยศาสตร์ดิจิทัล", status: "รอดำเนินการ", avatar: "https://i.pravatar.cc/150?img=11" },
    { id: "66085721", name: "วุฒิไกร แย้มพุ่ม", faculty: "ปรัชญาคลาสสิก", status: "สำเร็จ", avatar: "https://i.pravatar.cc/150?img=5" },
    { id: "66040408", name: "พชรพล ฤกษนันทน์", faculty: "ภัณฑารักษ์ศิลปะ", status: "ยกเลิก", avatar: "https://i.pravatar.cc/150?img=8" },
    { id: "66085365", name: "ฉัตรเพชร การิสุข", faculty: "ภาษาศาสตร์", status: "สำเร็จ", avatar: "https://i.pravatar.cc/150?img=9" },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case "สำเร็จ": return { bg: "#d1fae5", text: "#047857", dot: "#10b981" };
      case "รอดำเนินการ": return { bg: "#fef3c7", text: "#b45309", dot: "#f59e0b" };
      case "ยกเลิก": return { bg: "#fee2e2", text: "#b91c1c", dot: "#ef4444" };
      default: return { bg: COLORS.surfaceContainer, text: COLORS.onSurfaceVariant, dot: COLORS.outline };
    }
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        {/* --- Header --- */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity style={styles.iconButton}>
              <MaterialIcons name="menu" size={28} color={COLORS.primary} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>จัดการผู้ใช้งาน</Text>
          </View>
          <View style={styles.headerRight}>
            <Image source={{ uri: "https://i.pravatar.cc/150?img=12" }} style={styles.profilePic} />
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.filterSection}>
            <View style={styles.searchContainer}>
              <MaterialIcons name="search" size={24} color={COLORS.outline} style={styles.searchIcon} />
              <TextInput
                style={styles.searchInput}
                placeholder="ค้นหาด้วยชื่อหรือรหัส..."
                placeholderTextColor={COLORS.outline}
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll}>
              <TouchableOpacity style={styles.filterChip}>
                <Text style={styles.filterChipText}>คณะ</Text>
                <MaterialIcons name="keyboard-arrow-down" size={16} color={COLORS.secondary} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.filterBtnPrimary}>
                <MaterialIcons name="filter-list" size={16} color="white" />
                <Text style={styles.filterBtnText}>กรองข้อมูล</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>

          <View style={styles.userListContainer}>
            {userData.map((user, index) => {
              const statusStyle = getStatusStyle(user.status);
              return (
                <View key={index} style={styles.userCard}>
                  <Image source={{ uri: user.avatar }} style={styles.userAvatar} />
                  <View style={styles.userInfo}>
                    <Text style={styles.userId}>{user.id}</Text>
                    <Text style={styles.userName} numberOfLines={1}>{user.name}</Text>
                    <Text style={styles.userFaculty} numberOfLines={1}>{user.faculty}</Text>
                    <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}>
                      <View style={[styles.statusDot, { backgroundColor: statusStyle.dot }]} />
                      <Text style={[styles.statusText, { color: statusStyle.text }]}>{user.status}</Text>
                    </View>
                  </View>
                  <View style={styles.actionContainer}>
                    {user.status === "รอดำเนินการ" ? (
                      <View style={styles.pendingActions}>
                        <TouchableOpacity style={styles.approveBtn}><MaterialIcons name="check" size={18} color="white" /></TouchableOpacity>
                        <TouchableOpacity style={styles.rejectBtn}><MaterialIcons name="close" size={18} color={COLORS.error} /></TouchableOpacity>
                      </View>
                    ) : (
                      <TouchableOpacity style={styles.moreBtn}><MaterialIcons name="more-vert" size={24} color={COLORS.outline} /></TouchableOpacity>
                    )}
                  </View>
                </View>
              );
            })}
          </View>
        </ScrollView>

        {/* --- Floating Action Button --- */}
        <TouchableOpacity style={styles.fabBtn} activeOpacity={0.9}>
          <LinearGradient colors={[COLORS.primary, COLORS.secondary]} style={styles.fabGradient}>
            <MaterialIcons name="person-add" size={28} color="white" />
          </LinearGradient>
        </TouchableOpacity>

        {/* --- Bottom Navigation (เอาเมนู "จ่าย" ออกแล้ว) --- */}
        <View style={styles.bottomNav}>
          <TouchableOpacity style={styles.navItem} onPress={() => setView("DASHBOARD")}>
            <MaterialIcons name="dashboard" size={24} color={COLORS.outline} />
            <Text style={styles.navText}>หลัก</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem} onPress={() => setView("COURSE")}>
            <MaterialIcons name="auto-stories" size={24} color={COLORS.outline} />
            <Text style={styles.navText}>วิชา</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItemActive}>
            <View style={styles.navIconActive}>
              <MaterialIcons name="group" size={24} color={COLORS.secondary} />
            </View>
            <Text style={styles.navTextActive}>ผู้ใช้</Text>
          </TouchableOpacity>

          {/* ลบเมนู จ่าย ออกจากตรงนี้แล้ว */}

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
  headerTitle: { fontSize: 22, fontWeight: "900", color: COLORS.onSurface },
  profilePic: { width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: "rgba(167, 51, 85, 0.2)" },
  scrollContent: { padding: 20, paddingBottom: 120 },
  filterSection: { marginBottom: 24 },
  searchContainer: { flexDirection: "row", alignItems: "center", backgroundColor: COLORS.surfaceContainerLow, borderRadius: 30, paddingHorizontal: 16, height: 50, marginBottom: 16 },
  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, fontSize: 15, color: COLORS.onSurface },
  chipScroll: { flexDirection: "row" },
  filterChip: { flexDirection: "row", alignItems: "center", backgroundColor: COLORS.surfaceContainer, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20, marginRight: 10 },
  filterChipText: { fontSize: 12, fontWeight: "bold", color: COLORS.secondary, marginRight: 4 },
  filterBtnPrimary: { flexDirection: "row", alignItems: "center", backgroundColor: COLORS.primary, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20 },
  filterBtnText: { fontSize: 12, fontWeight: "bold", color: "#ffffff", marginLeft: 6 },
  userListContainer: { gap: 12 },
  userCard: { flexDirection: "row", alignItems: "center", backgroundColor: "#FFFFFF", borderRadius: 16, padding: 16, borderWidth: 1, borderColor: "rgba(214, 194, 196, 0.3)", elevation: 1 },
  userAvatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: COLORS.surfaceVariant },
  userInfo: { flex: 1, paddingHorizontal: 12 },
  userId: { fontSize: 12, fontWeight: "bold", color: COLORS.secondary },
  userName: { fontSize: 16, fontWeight: "bold", color: COLORS.onSurface },
  userFaculty: { fontSize: 12, color: COLORS.onSurfaceVariant },
  statusBadge: { alignSelf: "flex-start", flexDirection: "row", alignItems: "center", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, gap: 4, marginTop: 4 },
  statusDot: { width: 6, height: 6, borderRadius: 3 },
  statusText: { fontSize: 10, fontWeight: "bold" },
  pendingActions: { flexDirection: "row", gap: 8 },
  approveBtn: { width: 32, height: 32, borderRadius: 16, backgroundColor: COLORS.secondary, alignItems: "center", justifyContent: "center" },
  rejectBtn: { width: 32, height: 32, borderRadius: 16, backgroundColor: "rgba(186, 26, 26, 0.1)", alignItems: "center", justifyContent: "center" },
  fabBtn: { position: "absolute", bottom: 100, right: 20, zIndex: 40, elevation: 8 },
  fabGradient: { width: 56, height: 56, borderRadius: 28, alignItems: "center", justifyContent: "center" },
  
  // Bottom Nav แก้ไขให้เหลือ 4 เมนู
  bottomNav: { 
    position: "absolute", 
    bottom: 0, 
    left: 0, 
    right: 0, 
    flexDirection: "row", 
    justifyContent: "space-around", 
    alignItems: "center", 
    backgroundColor: "rgba(255, 248, 248, 0.95)", 
    borderTopLeftRadius: 32, 
    borderTopRightRadius: 32, 
    paddingBottom: 24, 
    paddingTop: 12, 
    elevation: 20 
  },
  navItemActive: { alignItems: "center" },
  navIconActive: { backgroundColor: COLORS.surfaceContainer, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 16 },
  navTextActive: { fontSize: 10, fontWeight: "bold", color: COLORS.secondary, marginTop: 4 },
  navItem: { alignItems: "center", opacity: 0.7 },
  navText: { fontSize: 10, fontWeight: "bold", color: COLORS.outline, marginTop: 4 },
});