import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image, Linking } from 'react-native';

const colors = {
  bg: '#0b1220',
  surface: 'rgba(255, 255, 255, 0.08)',
  text: '#f6f8ff',
  muted: '#a5b0cc',
  accent: '#6d8cff',
  accentSoft: 'rgba(109, 140, 255, 0.16)',
};

export default function App() {
  const [activeView, setActiveView] = useState('home');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.substring(1) || 'home';
      setActiveView(hash);
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (view) => {
    window.location.hash = view;
    setActiveView(view);
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.bg,
    },
    nav: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
      paddingHorizontal: 16,
      paddingVertical: 16,
      gap: 14,
      borderBottomWidth: 1,
      borderBottomColor: 'rgba(255, 255, 255, 0.08)',
      backgroundColor: 'rgba(11, 18, 32, 0.92)',
    },
    navLink: {
      paddingHorizontal: 18,
      paddingVertical: 12,
      borderRadius: 999,
      justifyContent: 'center',
      alignItems: 'center',
    },
    navLinkActive: {
      backgroundColor: 'rgba(109, 140, 255, 0.22)',
    },
    navText: {
      color: colors.text,
      fontSize: 15,
      fontWeight: '600',
    },
    content: {
      flex: 1,
      paddingHorizontal: 32,
      paddingVertical: 32,
    },
    hidden: {
      display: 'none',
    },
    // HOME STYLES
    heroCard: {
      backgroundColor: 'rgba(255, 255, 255, 0.06)',
      borderWidth: 1,
      borderColor: 'rgba(255, 255, 255, 0.12)',
      borderRadius: 28,
      padding: 36,
      marginBottom: 32,
    },
    heroHeadline: {
      marginBottom: 28,
    },
    subtitle: {
      color: colors.accent,
      fontSize: 12,
      fontWeight: '700',
      letterSpacing: 2.88,
      textTransform: 'uppercase',
      marginBottom: 18,
    },
    heroTitle: {
      fontSize: 44,
      fontWeight: '700',
      color: colors.text,
      marginBottom: 18,
      lineHeight: 43,
    },
    heroDescription: {
      color: colors.muted,
      fontSize: 16,
      lineHeight: 25,
      marginBottom: 28,
    },
    heroActions: {
      flexDirection: 'row',
      gap: 16,
      flexWrap: 'wrap',
    },
    button: {
      paddingHorizontal: 26,
      paddingVertical: 14,
      borderRadius: 999,
      justifyContent: 'center',
      alignItems: 'center',
    },
    buttonPrimary: {
      background: 'linear-gradient(135deg, #6d8cff, #7be8b2)',
    },
    buttonSecondary: {
      borderWidth: 1,
      borderColor: 'rgba(255, 255, 255, 0.16)',
    },
    buttonText: {
      color: colors.text,
      fontWeight: '600',
      fontSize: 15,
    },
    infoGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 20,
      marginTop: 36,
    },
    infoCard: {
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      borderWidth: 1,
      borderColor: 'rgba(255, 255, 255, 0.1)',
      borderRadius: 24,
      padding: 22,
      flex: 1,
      minWidth: '45%',
    },
    infoCardTitle: {
      color: colors.text,
      fontSize: 15,
      fontWeight: '600',
      marginBottom: 10,
    },
    infoCardText: {
      color: colors.muted,
      fontSize: 15,
      lineHeight: 22,
    },
    // PROFILE STYLES
    profileBox: {
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      borderWidth: 1,
      borderColor: 'rgba(255, 255, 255, 0.12)',
      borderRadius: 28,
      padding: 28,
      gap: 24,
    },
    avatar: {
      width: 280,
      height: 280,
      borderRadius: 36,
      overflow: 'hidden',
      backgroundColor: 'rgba(123, 232, 178, 0.2)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    avatarImage: {
      width: '100%',
      height: '100%',
      resizeMode: 'cover',
    },
    profileTitle: {
      fontSize: 23,
      fontWeight: '700',
      color: colors.text,
      marginBottom: 6,
    },
    profileText: {
      color: colors.muted,
      fontSize: 16,
      lineHeight: 25,
      marginBottom: 16,
    },
    profileMeta: {
      gap: 12,
    },
    metaItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: 12,
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderRadius: 18,
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      borderWidth: 1,
      borderColor: 'rgba(255, 255, 255, 0.08)',
    },
    metaLabel: {
      color: colors.text,
      fontSize: 15,
    },
    metaValue: {
      color: colors.accent,
      fontSize: 15,
      fontWeight: '600',
    },
    // SECTION STYLES
    section: {
      paddingVertical: 32,
      gap: 24,
    },
    sectionTitle: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 14,
      marginBottom: 20,
    },
    sectionNumber: {
      width: 42,
      height: 42,
      borderRadius: 21,
      backgroundColor: 'rgba(109, 140, 255, 0.14)',
      color: colors.accent,
      fontWeight: '700',
      fontSize: 16,
      textAlign: 'center',
      lineHeight: 42,
    },
    sectionHeading: {
      fontSize: 21,
      fontWeight: '700',
      color: colors.text,
      letterSpacing: 0.32,
    },
    aboutGrid: {
      gap: 24,
    },
    aboutText: {
      color: colors.muted,
      fontSize: 16,
      lineHeight: 28,
    },
    statsGrid: {
      gap: 18,
    },
    statCard: {
      paddingHorizontal: 20,
      paddingVertical: 20,
      borderRadius: 24,
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      borderWidth: 1,
      borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    statNumber: {
      fontSize: 25,
      fontWeight: '700',
      color: colors.text,
      marginBottom: 10,
    },
    statLabel: {
      fontSize: 15,
      color: colors.muted,
    },
    contactGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 18,
    },
    contactItem: {
      flex: 1,
      minWidth: '30%',
      paddingHorizontal: 22,
      paddingVertical: 22,
      borderRadius: 24,
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      borderWidth: 1,
      borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    contactLabel: {
      fontSize: 17,
      fontWeight: '600',
      color: colors.accent,
      marginBottom: 10,
    },
    contactValue: {
      fontSize: 15,
      color: colors.muted,
    },
    link: {
      color: '#7be8b2',
    },
  });

  return (
    <ScrollView style={styles.container}>
      {/* NAVIGATION */}
      <View style={styles.nav}>
        {['home', 'profile', 'about', 'contact'].map((view) => (
          <TouchableOpacity
            key={view}
            style={[styles.navLink, activeView === view && styles.navLinkActive]}
            onPress={() => navigateTo(view)}
          >
            <Text style={styles.navText}>
              {view === 'home' && 'Home'}
              {view === 'profile' && 'Profil'}
              {view === 'about' && 'Tentang Saya'}
              {view === 'contact' && 'Kontak'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* HOME VIEW */}
      {activeView === 'home' && (
        <View style={styles.content}>
          <View style={styles.heroCard}>
            <View style={styles.heroHeadline}>
              <Text style={styles.subtitle}>Personal Profile</Text>
              <Text style={styles.heroTitle}>Halo, saya Mey</Text>
              <Text style={styles.heroDescription}>
                Saya mahasiswa Program Studi Teknologi Informasi, Fakultas Teknik, Universitas Mahasaraswati. Saat ini saya berada di Semester 4 dan memiliki minat dalam pengembangan web, desain antarmuka (UI/UX), serta teknologi digital.
              </Text>
            </View>
            <View style={styles.heroActions}>
              <TouchableOpacity style={[styles.button, styles.buttonPrimary]} onPress={() => navigateTo('about')}>
                <Text style={[styles.buttonText, { color: '#0f172a' }]}>Tentang Saya</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.button, styles.buttonSecondary]} onPress={() => navigateTo('contact')}>
                <Text style={styles.buttonText}>Hubungi</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.infoGrid}>
            {[
              { label: 'Status', value: 'Mahasiswa Aktif' },
              { label: 'Program Studi', value: 'Teknologi Informasi' },
              { label: 'Fakultas', value: 'Teknik' },
              { label: 'Minat Bidang', value: 'Web Development, UI/UX Design, Sistem Informasi' },
            ].map((item, idx) => (
              <View key={idx} style={styles.infoCard}>
                <Text style={styles.infoCardTitle}>{item.label}</Text>
                <Text style={styles.infoCardText}>{item.value}</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* PROFILE VIEW */}
      {activeView === 'profile' && (
        <View style={styles.content}>
          <View style={styles.profileBox}>
            <View style={styles.avatar}>
              <Image source={{ uri: 'image/fotoprofil.web.png' }} style={styles.avatarImage} />
            </View>
            <View>
              <Text style={styles.profileTitle}>Profil</Text>
              <Text style={styles.profileText}>
                Saya adalah mahasiswa Program Studi Teknologi Informasi, Fakultas Teknik, Universitas Mahasaraswati yang saat ini sedang menempuh pendidikan pada Semester 4.
              </Text>
              <Text style={styles.profileText}>
                Saya memiliki pengalaman pendidikan sejak SD hingga perguruan tinggi, serta pelatihan private melalui Dicoding CA di salah satu brand myskil.id.
              </Text>
              <Text style={styles.profileText}>
                Saya memiliki minat dalam bidang pengembangan web, desain UI/UX, sistem informasi, dan teknologi digital, serta bersemangat terus belajar dan mengembangkan kemampuan teknis.
              </Text>
              <Text style={[styles.profileText, { marginTop: 12, fontWeight: '700' }]}>Biodata Pendidikan</Text>
              <Text style={styles.profileText}>• SD: SDK Katolik Karot (2013-2018)</Text>
              <Text style={styles.profileText}>• SMP: SMP Katolik Widya Bhakti Ruteng (2018-2021)</Text>
              <Text style={styles.profileText}>• SMA: SMA Katolik Widya Bhakti Ruteng (2021-2024)</Text>
              <Text style={styles.profileText}>• Perguruan Tinggi: Universitas Mahasaraswati</Text>
              <Text style={styles.profileText}>• Students Dicoding: CA di salah satu brand myskil.id</Text>
            </View>
            <View style={styles.profileMeta}>
              {[
                { label: 'Program Studi', value: 'Teknologi Informasi' },
                { label: 'Fakultas', value: 'Teknik' },
                { label: 'Universitas', value: 'Universitas Mahasaraswati' },
                { label: 'Semester', value: '4' },
                { label: 'Status', value: 'Mahasiswa Aktif' },
                { label: 'Minat Bidang', value: 'Web Development, UI/UX Design' },
              ].map((item, idx) => (
                <View key={idx} style={styles.metaItem}>
                  <Text style={styles.metaLabel}>{item.label}</Text>
                  <Text style={styles.metaValue}>{item.value}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      )}

      {/* ABOUT VIEW */}
      {activeView === 'about' && (
        <View style={styles.content}>
          <View style={styles.section}>
            <View style={styles.sectionTitle}>
              <Text style={styles.sectionNumber}>01</Text>
              <Text style={styles.sectionHeading}>Tentang Saya</Text>
            </View>
            <View style={styles.aboutGrid}>
              <View>
                <Text style={styles.aboutText}>
                  Saya adalah mahasiswa Program Studi Teknologi Informasi di Fakultas Teknik Universitas Mahasaraswati, saat ini berada di Semester 4. Saya memiliki minat yang kuat pada pengembangan web, desain antarmuka (UI/UX), dan teknologi digital.
                </Text>
                <Text style={styles.aboutText}>
                  Saya senang mempelajari teknologi baru dan mengembangkan keterampilan untuk menciptakan solusi yang bermanfaat bagi masyarakat. Saya percaya bahwa desain yang baik harus membantu pengguna dan menghadirkan pengalaman digital yang mudah dan menyenangkan.
                </Text>
                <Text style={styles.aboutText}>
                  Di luar kegiatan akademis, saya terus mengeksplorasi tren UI/UX dan praktik terbaik pengembangan web untuk mengembangkan portofolio yang kuat dan relevan.
                </Text>
              </View>
              <View style={styles.statsGrid}>
                {[
                  { stat: '95%', label: 'Kesesuaian desain dengan kebutuhan' },
                  { stat: '4.9', label: 'Rating kepuasan' },
                  { stat: '10+', label: 'Proyek diselesaikan' },
                ].map((item, idx) => (
                  <View key={idx} style={styles.statCard}>
                    <Text style={styles.statNumber}>{item.stat}</Text>
                    <Text style={styles.statLabel}>{item.label}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        </View>
      )}

      {/* CONTACT VIEW */}
      {activeView === 'contact' && (
        <View style={styles.content}>
          <View style={styles.section}>
            <View style={styles.sectionTitle}>
              <Text style={styles.sectionNumber}>02</Text>
              <Text style={styles.sectionHeading}>Kontak</Text>
            </View>
            <View style={styles.contactGrid}>
              {[
                { label: 'Email', value: 'meilanitauk@email.com', link: 'mailto:meilanitauk@email.com' },
                { label: 'Telepon', value: '+62 812-4654-7850', link: 'tel:+6281246547850' },
                { label: 'Instagram', value: '@meyzee_17', link: 'https://www.instagram.com/meyzee_17' },
                { label: 'Lokasi', value: 'Indonesia' },
                { label: 'Jam Kerja', value: 'Senin-Jumat, 09:00-17:00 WIB' },
                { label: 'Website', value: 'meyportofolio.id', link: 'https://meyportofolio.id' },
              ].map((item, idx) => (
                <View key={idx} style={styles.contactItem}>
                  <Text style={styles.contactLabel}>{item.label}</Text>
                  <TouchableOpacity onPress={() => item.link && Linking.openURL(item.link)}>
                    <Text style={[styles.contactValue, item.link && styles.link]}>{item.value}</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </View>
        </View>
      )}
    </ScrollView>
  );
}
