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
// 🌟 นำเข้า COLORS จากไฟล์ theme
import { COLORS } from "./theme"; 

export default function AdminCourseScreen({ setView }) {
  const [searchQuery, setSearchQuery] = useState("");

  const courseData = [
    { id: "CS-101", title: "มนุษยวิทยาในโลกดิจิทัล", teacher: "ดร. เอลาร่า ธอร์น", enrolled: 12, maxSeats: 20, price: "$1,200", status: "เปิดรับ", statusColor: "#15803d", statusBg: "#dcfce7", progress: 60, prerequisite: false },
    { id: "LIT-204", title: "กวีนิพนธ์สมัยใหม่", teacher: "ศ. จูเลียน เวน", enrolled: 15, maxSeats: 15, price: "$850", status: "เต็ม", statusColor: "#b91c1c", statusBg: "#fee2e2", progress: 100, prerequisite: true, progressColor: "#ef4444" },
    { id: "ARC-402", title: "ผังเมืองสถาปัตยกรรมบรูทัลลิสต์", teacher: "สถาปนิก ซาร่าห์ เชน", enrolled: 5, maxSeats: 12, price: "$1,550", status: "ปิดรับ", statusColor: "#52525b", statusBg: "#e4e4e7", progress: 41, prerequisite: false },
    { id: "PHI-331", title: "จริยธรรมในปัญญาประดิษฐ์", teacher: "ดร. มาร์คัส ออเรลิอัส", enrolled: 22, maxSeats: 30, price: "$950", status: "เปิดรับ", statusColor: "#15803d", statusBg: "#dcfce7", progress: 73, prerequisite: false },
  ];

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <TouchableOpacity style={styles.iconButton}>
              <MaterialIcons name="menu" size={28} color={COLORS.primary} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>จัดการรายวิชา</Text>
          </View>
          <View style={styles.headerRight}>
            <Image source={{ uri: "https://i.pravatar.cc/150?img=5" }} style={styles.profilePic} />
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          {/* Hero & Search */}
          <View style={styles.heroSection}>
            <Text style={styles.heroTitle}>แค็ตตาล็อกรายวิชา</Text>
            <Text style={styles.heroDesc}>จัดการหลักสูตร ติดตามการลงทะเบียน และดูแลเส้นทางการศึกษา</Text>
            
            <View style={styles.searchContainer}>
              <MaterialIcons name="search" size={24} color={COLORS.outline} style={styles.searchIcon} />
              <TextInput
                style={styles.searchInput}
                placeholder="ค้นหารายวิชา..."
                placeholderTextColor={COLORS.outline}
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>
          </View>

          {/* Course Grid */}
          <View style={styles.courseGrid}>
            {courseData.map((course, index) => (
              <TouchableOpacity key={index} style={styles.courseCard} activeOpacity={0.8}>
                <View style={styles.cardHeaderRow}>
                  <View style={styles.courseIdBadge}>
                    <Text style={styles.courseIdText}>{course.id}</Text>
                  </View>
                  <View style={styles.cardActions}>
                    <TouchableOpacity style={styles.actionIconBtn}>
                      <MaterialIcons name="edit" size={16} color={COLORS.outline} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionIconBtn}>
                      <MaterialIcons name="delete" size={16} color={COLORS.error} />
                    </TouchableOpacity>
                  </View>
                </View>

                <Text style={styles.courseTitle} numberOfLines={2}>{course.title}</Text>
                <Text style={styles.courseTeacher}>{course.teacher}</Text>

                <View style={styles.progressSection}>
                  <View style={styles.progressRow}>
                    <Text style={styles.progressLabel}>การลงทะเบียน</Text>
                    <Text style={styles.progressValue}>{course.enrolled} / {course.maxSeats}</Text>
                  </View>
                  <View style={styles.progressBarBg}>
                    <LinearGradient
                      colors={[COLORS.primary, COLORS.secondary]}
                      start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                      style={[styles.progressBarFill, { width: `${course.progress}%` }]}
                    />
                  </View>

                  <View style={styles.bottomRow}>
                    <Text style={styles.priceText}>{course.price}</Text>
                    <View style={[styles.statusBadge, { backgroundColor: course.statusBg }]}>
                      <Text style={[styles.statusText, { color: course.statusColor }]}>{course.status}</Text>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* Bottom Nav (เอาเมนู "จ่าย" ออกแล้ว) */}
        <View style={styles.bottomNav}>
          <TouchableOpacity style={styles.navItem} onPress={() => setView("DASHBOARD")}>
            <MaterialIcons name="dashboard" size={24} color={COLORS.outline} />
            <Text style={styles.navText}>หลัก</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.navItemActive}>
            <View style={styles.navIconActive}>
              <MaterialIcons name="auto-stories" size={24} color={COLORS.secondary} />
            </View>
            <Text style={styles.navTextActive}>วิชา</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.navItem} onPress={() => setView("USER")}>
            <MaterialIcons name="group" size={24} color={COLORS.outline} />
            <Text style={styles.navText}>ผู้ใช้</Text>
          </TouchableOpacity>

          {/* เมนู "จ่าย" (BILLING) ถูกลบออกไปจากจุดนี้แล้ว */}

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
  heroSection: { marginBottom: 30 },
  heroTitle: { fontSize: 32, fontWeight: "900", color: COLORS.onSurface, marginBottom: 8 },
  heroDesc: { fontSize: 14, color: COLORS.onSurfaceVariant, lineHeight: 22, marginBottom: 24 },
  searchContainer: { flexDirection: "row", alignItems: "center", backgroundColor: "white", borderRadius: 16, paddingHorizontal: 16, height: 56, elevation: 1 },
  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, fontSize: 16, color: COLORS.onSurface },
  courseGrid: { gap: 16 },
  courseCard: { backgroundColor: "white", borderRadius: 16, padding: 20, borderWidth: 1, borderColor: "rgba(214, 194, 196, 0.3)", elevation: 1 },
  cardHeaderRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 12 },
  courseIdBadge: { backgroundColor: COLORS.surfaceContainer, paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12 },
  courseIdText: { fontSize: 10, fontWeight: "bold", color: COLORS.primary },
  courseTitle: { fontSize: 18, fontWeight: "bold", color: COLORS.onSurface, marginBottom: 4 },
  courseTeacher: { fontSize: 13, color: COLORS.onSurfaceVariant, marginBottom: 12 },
  progressSection: { marginTop: 12, paddingTop: 15, borderTopWidth: 1, borderTopColor: "rgba(214, 194, 196, 0.2)" },
  progressRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
  progressLabel: { fontSize: 12, color: COLORS.outline },
  progressValue: { fontSize: 12, fontWeight: "bold" },
  progressBarBg: { height: 6, backgroundColor: COLORS.surfaceContainer, borderRadius: 3, overflow: "hidden", marginBottom: 16 },
  progressBarFill: { height: "100%", borderRadius: 3 },
  bottomRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  priceText: { fontSize: 14, fontWeight: "bold", color: COLORS.secondary },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
  statusText: { fontSize: 10, fontWeight: "bold" },
  
  // Bottom Navigation 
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
  navIconActive: { backgroundColor: COLORS.surfaceContainer, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 16, marginBottom: 2 },
  navTextActive: { fontSize: 10, fontWeight: "bold", color: COLORS.secondary, marginTop: 4 },
  navItem: { alignItems: "center", opacity: 0.7 },
  navText: { fontSize: 10, fontWeight: "bold", color: COLORS.outline, marginTop: 4 },
});