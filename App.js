import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  Easing,
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

import {
  conectarCarregador,
  aprovarPagamento
} from "./services/api";

const USER = "#usuario1";

const chargers = [
  { id: "01", name: "Carregador 01", model: "GW60K-HCA", connector: "CCS2", power: "22 kW", station: "Alto do Ipiranga", distance: "280 m" },
  { id: "02", name: "Carregador 02", model: "GW60K-HCA", connector: "Tipo 2", power: "24 kW", station: "EMPS Paulista", distance: "1,1 km" },
  { id: "03", name: "Carregador 03", model: "GW60K-HCA", connector: "CCS2", power: "30 kW", station: "Shopping Central", distance: "1,8 km" }
];

const scenarios = [
  { energy: "12 kWh", time: "35 minutos", power: "22 kW", price: "R$ 18,00", progress: 46, range: "142 km" },
  { energy: "18 kWh", time: "50 minutos", power: "24 kW", price: "R$ 27,00", progress: 64, range: "218 km" },
  { energy: "25 kWh", time: "1h10min", power: "30 kW", price: "R$ 37,50", progress: 82, range: "304 km" }
];

export default function App() {
  const [selectedCharger, setSelectedCharger] = useState(null);
  const [session, setSession] = useState(null);
  const [paid, setPaid] = useState(false);
  const entrance = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    entrance.setValue(0);
    Animated.timing(entrance, {
      toValue: 1,
      duration: 520,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true
    }).start();
  }, [entrance, selectedCharger, paid]);

  const contentStyle = {
    opacity: entrance,
    transform: [
      {
        translateY: entrance.interpolate({
          inputRange: [0, 1],
          outputRange: [18, 0]
        })
      }
    ]
  };

  const statusText = useMemo(() => {
    if (paid) return "Recarga liberada com sucesso";
    if (selectedCharger) return "Seu veículo está conectado";
    return "Carregadores GoodWe disponíveis";
  }, [paid, selectedCharger]);

  async function connectCharger(charger) {
  const randomSession =
    scenarios[Math.floor(Math.random() * scenarios.length)];

  setSelectedCharger(charger);
  setSession(randomSession);
  setPaid(false);

  try {
    const resposta = await conectarCarregador(
  USER,
  charger.name,
  randomSession
);

    console.log("API:", resposta);
  } catch (erro) {
    console.log("Erro API:", erro);
  }
}

  function resetFlow() {
    setSelectedCharger(null);
    setSession(null);
    setPaid(false);
  }

  async function simulatePayment() {
  setPaid(true);

  try {
    const resposta = await aprovarPagamento(
      USER,
      selectedCharger.name
    );

    console.log("Pagamento:", resposta);
  } catch (erro) {
    console.log("Erro pagamento:", erro);
  }
}

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#03070B" />
      <View style={styles.appShell}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Header statusText={statusText} />

          <Animated.View style={contentStyle}>
            {!selectedCharger && (
              <>
                <View style={styles.heroCard}>
                  <View style={styles.heroCopy}>
                    <Text style={styles.heroEyebrow}>EMPS Site conectado</Text>
                    <Text style={styles.heroTitle}>Estações próximas</Text>
                    <Text style={styles.heroText}>Selecione um carregador GoodWe para simular a recarga pré-paga.</Text>
                  </View>
                  <GoodWeCharger compact />
                </View>

                <Text style={styles.sectionTitle}>Carregadores disponíveis</Text>
                {chargers.map((charger, index) => (
                  <ChargerCard key={charger.id} charger={charger} index={index} onConnect={connectCharger} />
                ))}
              </>
            )}

            {selectedCharger && session && !paid && (
              <>
                <ConnectionCard charger={selectedCharger} />
                <DashboardCard charger={selectedCharger} session={session} paid={paid} />
                <SessionCard charger={selectedCharger} onCancel={resetFlow} />
                <QuickActions />
                <TouchableOpacity style={styles.payButton} activeOpacity={0.86} onPress={simulatePayment}>
                  <Ionicons name="card" size={22} color="#FFFFFF" />
                  <Text style={styles.payButtonText}>Pagar {session.price}</Text>
                </TouchableOpacity>
              </>
            )}

            {selectedCharger && session && paid && (
              <>
                <SuccessCard />
                <DashboardCard charger={selectedCharger} session={session} paid={paid} />
                <TransactionCard charger={selectedCharger} session={session} />
                <QuickActions />
                <TouchableOpacity style={styles.payButton} activeOpacity={0.86} onPress={resetFlow}>
                  <Ionicons name="flash" size={22} color="#FFFFFF" />
                  <Text style={styles.payButtonText}>Nova recarga</Text>
                </TouchableOpacity>
              </>
            )}
          </Animated.View>
        </ScrollView>

        <BottomNav />
      </View>
    </SafeAreaView>
  );
}

function Header({ statusText }) {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.timeText}>9:41</Text>
        <Text style={styles.greeting}>Olá, Motorista!</Text>
        <View style={styles.statusLine}>
          <View style={styles.statusDot} />
          <Text style={styles.statusLineText}>{statusText}</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.bellButton} activeOpacity={0.82}>
        <Ionicons name="notifications-outline" size={27} color="#FFFFFF" />
        <View style={styles.notificationBadge}>
          <Text style={styles.notificationText}>2</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

function ChargerCard({ charger, index, onConnect }) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: 1,
      duration: 420,
      delay: index * 85,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true
    }).start();
  }, [anim, index]);

  const animatedStyle = {
    opacity: anim,
    transform: [
      {
        translateY: anim.interpolate({
          inputRange: [0, 1],
          outputRange: [18, 0]
        })
      }
    ]
  };

  return (
    <Animated.View style={[styles.stationCard, animatedStyle]}>
      <View style={styles.stationTop}>
        <View style={styles.stationThumb}>
          <GoodWeCharger compact />
        </View>
        <View style={styles.stationInfo}>
          <Text style={styles.stationName}>{charger.name}</Text>
          <Text style={styles.stationModel}>GoodWe {charger.model}</Text>
          <View style={styles.stationMetaRow}>
            <Text style={styles.stationMeta}>{charger.connector}</Text>
            <Text style={styles.stationMeta}>{charger.power}</Text>
            <Text style={styles.stationMeta}>{charger.distance}</Text>
          </View>
        </View>
        <View style={styles.availableBadge}>
          <View style={styles.badgeDot} />
          <Text style={styles.availableText}>Disponível</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.connectButton} activeOpacity={0.86} onPress={() => onConnect(charger)}>
        <Ionicons name="flash" size={18} color="#38E24C" />
        <Text style={styles.connectButtonText}>Conectar</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

function ConnectionCard({ charger }) {
  return (
    <View style={styles.signalCard}>
      <View style={styles.connectedLine}>
        <View style={styles.statusDot} />
        <Text style={styles.connectedText}>{USER} conectado ao {charger.name}</Text>
      </View>
      <View style={styles.signalBox}>
        <Text style={styles.signalLabel}>Sinal enviado ao EMPS Site</Text>
        <Text style={styles.signalText}>{USER} conectou no {charger.name}</Text>
      </View>
    </View>
  );
}

function DashboardCard({ charger, session, paid }) {
  return (
    <View style={styles.dashboardCard}>
      <View style={styles.dashboardHeader}>
        <View>
          <Text style={styles.dashboardTitle}>Carregador GoodWe</Text>
          <Text style={styles.dashboardModel}>{charger.model}</Text>
        </View>
        <Text style={styles.goodweLogo}>GOODWE</Text>
      </View>

      <View style={styles.dashboardBody}>
        <View style={styles.chargerColumn}>
          <GoodWeCharger />
        </View>
        <View style={styles.liveStats}>
          <View style={styles.chargingBadge}>
            <Ionicons name={paid ? "checkmark-circle" : "flash"} size={18} color="#38E24C" />
            <Text style={styles.chargingBadgeText}>{paid ? "Carregando" : "Aguardando pagamento"}</Text>
          </View>
          <StatLine label="Potência" value={session.power} />
          <StatLine label="Energia" value={session.energy} />
          <StatLine label="Tempo" value={session.time} />
          <StatLine label={paid ? "Valor pago" : "Valor final"} value={session.price} />
        </View>
      </View>

      <View style={styles.progressLabelRow}>
        <Text style={styles.progressLabel}>Estado de carga</Text>
        <Text style={styles.progressValue}>{session.progress}%</Text>
      </View>
      <ProgressBar value={session.progress} />
      <Text style={styles.rangeText}>Autonomia estimada: {session.range}</Text>
    </View>
  );
}

function ProgressBar({ value }) {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    progress.setValue(0);
    Animated.timing(progress, {
      toValue: value,
      duration: 900,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false
    }).start();
  }, [progress, value]);

  const width = progress.interpolate({
    inputRange: [0, 100],
    outputRange: ["0%", "100%"]
  });

  return (
    <View style={styles.progressShell}>
      <Animated.View style={[styles.progressFill, { width }]} />
    </View>
  );
}

function SessionCard({ charger, onCancel }) {
  return (
    <View style={styles.sessionCard}>
      <Text style={styles.blockTitle}>Sessão atual</Text>
      <View style={styles.sessionGrid}>
        <InfoColumn label="Início" value="Hoje, 08:15" />
        <InfoColumn label="Conector" value={charger.connector} />
        <InfoColumn label="Estação" value={charger.station} />
      </View>
      <TouchableOpacity style={styles.endButton} activeOpacity={0.82} onPress={onCancel}>
        <MaterialCommunityIcons name="diamond-outline" size={21} color="#FF303A" />
        <Text style={styles.endButtonText}>Encerrar sessão</Text>
      </TouchableOpacity>
    </View>
  );
}

function TransactionCard({ charger, session }) {
  return (
    <View style={styles.transactionCard}>
      <View style={styles.transactionHeader}>
        <Text style={styles.blockTitle}>Últimas transações</Text>
        <Text style={styles.redLink}>Ver todas</Text>
      </View>
      <View style={styles.transactionRow}>
        <View>
          <Text style={styles.transactionText}>Hoje, 08:15</Text>
          <Text style={styles.transactionSubtext}>{charger.station}</Text>
        </View>
        <Text style={styles.transactionText}>{session.energy}</Text>
        <Text style={styles.transactionText}>{session.price}</Text>
      </View>
    </View>
  );
}

function SuccessCard() {
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 950, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0, duration: 950, easing: Easing.inOut(Easing.quad), useNativeDriver: true })
      ])
    ).start();
  }, [pulse]);

  const scale = pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.06] });

  return (
    <View style={styles.successCard}>
      <Animated.View style={[styles.successIcon, { transform: [{ scale }] }]}>
        <Ionicons name="checkmark" size={42} color="#061007" />
      </Animated.View>
      <Text style={styles.successTitle}>Pagamento processado.</Text>
      <Text style={styles.successText}>Recarga liberada com sucesso</Text>
    </View>
  );
}

function QuickActions() {
  const actions = [
    { label: "Mapa", icon: "map-outline" },
    { label: "Histórico", icon: "time-outline" },
    { label: "Pagamento", icon: "card-outline" },
    { label: "Ajuda", icon: "help-circle-outline" }
  ];

  return (
    <View style={styles.quickActions}>
      {actions.map((action) => (
        <TouchableOpacity key={action.label} style={styles.quickAction} activeOpacity={0.82}>
          <Ionicons name={action.icon} size={20} color="#FFFFFF" />
          <Text style={styles.quickActionText}>{action.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

function InfoColumn({ label, value }) {
  return (
    <View style={styles.infoColumn}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

function StatLine({ label, value }) {
  return (
    <View style={styles.statLine}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
}

function GoodWeCharger({ compact }) {
  return (
    <View style={[styles.chargerImage, compact && styles.chargerImageCompact]}>
      <Image source={require("./assets/goodwe-charger.png")} style={styles.chargerPhoto} resizeMode="contain" />
    </View>
  );
}

function BottomNav() {
  const items = [
    { label: "Início", icon: "home-outline", active: true },
    { label: "Estações", icon: "business-outline" },
    { label: "Carteira", icon: "briefcase-outline" },
    { label: "Perfil", icon: "person-outline" }
  ];

  return (
    <View style={styles.bottomNav}>
      {items.map((item) => (
        <View key={item.label} style={styles.navItem}>
          <Ionicons name={item.icon} size={28} color={item.active ? "#FF303A" : "#B9C0CA"} />
          <Text style={[styles.navLabel, item.active && styles.navLabelActive]}>{item.label}</Text>
        </View>
      ))}
      <View style={styles.homeIndicator} />
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#03070B"
  },
  appShell: {
    flex: 1,
    backgroundColor: "#03070B"
  },
  content: {
    padding: 20,
    paddingBottom: 126
  },
  header: {
    alignItems: "flex-start",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 22
  },
  timeText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 26
  },
  greeting: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "900"
  },
  statusLine: {
    alignItems: "center",
    flexDirection: "row",
    marginTop: 10
  },
  statusDot: {
    backgroundColor: "#38E24C",
    borderRadius: 6,
    height: 12,
    marginRight: 10,
    width: 12
  },
  statusLineText: {
    color: "#38E24C",
    fontSize: 17,
    fontWeight: "600"
  },
  bellButton: {
    alignItems: "center",
    height: 46,
    justifyContent: "center",
    marginTop: 58,
    width: 46
  },
  notificationBadge: {
    alignItems: "center",
    backgroundColor: "#FF303A",
    borderRadius: 13,
    height: 26,
    justifyContent: "center",
    position: "absolute",
    right: 0,
    top: 0,
    width: 26
  },
  notificationText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900"
  },
  heroCard: {
    alignItems: "center",
    backgroundColor: "#071016",
    borderColor: "#11232D",
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 22,
    minHeight: 188,
    overflow: "hidden",
    padding: 22,
    elevation: 7,
    shadowColor: "#000000",
    shadowOpacity: 0.34,
    shadowRadius: 18
  },
  heroCopy: {
    flex: 1,
    paddingRight: 16
  },
  heroEyebrow: {
    color: "#38E24C",
    fontSize: 13,
    fontWeight: "800",
    marginBottom: 8
  },
  heroTitle: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "900"
  },
  heroText: {
    color: "#B9C0CA",
    fontSize: 15,
    lineHeight: 22,
    marginTop: 10
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "900",
    marginBottom: 14
  },
  stationCard: {
    backgroundColor: "#071016",
    borderColor: "#10232D",
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 14,
    padding: 16,
    elevation: 6,
    shadowColor: "#000000",
    shadowOpacity: 0.28,
    shadowRadius: 16
  },
  stationTop: {
    alignItems: "center",
    flexDirection: "row"
  },
  stationThumb: {
    alignItems: "center",
    backgroundColor: "#03070B",
    borderRadius: 14,
    height: 88,
    justifyContent: "center",
    marginRight: 14,
    overflow: "hidden",
    width: 72
  },
  stationInfo: {
    flex: 1
  },
  stationName: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "900"
  },
  stationModel: {
    color: "#AEB7C3",
    fontSize: 14,
    marginTop: 4
  },
  stationMetaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 10
  },
  stationMeta: {
    backgroundColor: "#0D171F",
    borderColor: "#1B303B",
    borderRadius: 10,
    borderWidth: 1,
    color: "#DDE3EA",
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 6,
    marginRight: 6,
    paddingHorizontal: 9,
    paddingVertical: 5
  },
  availableBadge: {
    alignItems: "center",
    backgroundColor: "rgba(56, 226, 76, 0.12)",
    borderRadius: 12,
    flexDirection: "row",
    paddingHorizontal: 10,
    paddingVertical: 7
  },
  badgeDot: {
    backgroundColor: "#38E24C",
    borderRadius: 4,
    height: 8,
    marginRight: 6,
    width: 8
  },
  availableText: {
    color: "#38E24C",
    fontSize: 12,
    fontWeight: "900"
  },
  connectButton: {
    alignItems: "center",
    backgroundColor: "#10191F",
    borderColor: "#274733",
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: "row",
    height: 50,
    justifyContent: "center",
    marginTop: 16
  },
  connectButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "900",
    marginLeft: 8
  },
  signalCard: {
    backgroundColor: "#071016",
    borderColor: "#11232D",
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 14,
    padding: 16
  },
  connectedLine: {
    alignItems: "center",
    flexDirection: "row",
    marginBottom: 14
  },
  connectedText: {
    color: "#FFFFFF",
    flex: 1,
    fontSize: 16,
    fontWeight: "800"
  },
  signalBox: {
    backgroundColor: "#03070B",
    borderColor: "#172831",
    borderRadius: 14,
    borderWidth: 1,
    padding: 13
  },
  signalLabel: {
    color: "#38E24C",
    fontSize: 13,
    fontWeight: "900",
    marginBottom: 5
  },
  signalText: {
    color: "#D8DEE7",
    fontSize: 14,
    lineHeight: 20
  },
  dashboardCard: {
    backgroundColor: "#071016",
    borderColor: "#11232D",
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 16,
    overflow: "hidden",
    padding: 18,
    elevation: 8,
    shadowColor: "#000000",
    shadowOpacity: 0.34,
    shadowRadius: 20
  },
  dashboardHeader: {
    alignItems: "flex-start",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12
  },
  dashboardTitle: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "900"
  },
  dashboardModel: {
    color: "#B9C0CA",
    fontSize: 18,
    marginTop: 7
  },
  goodweLogo: {
    color: "#FF303A",
    fontSize: 20,
    fontWeight: "900",
    marginTop: 5
  },
  dashboardBody: {
    flexDirection: "row",
    marginTop: 8
  },
  chargerColumn: {
    alignItems: "center",
    flex: 0.92,
    justifyContent: "center",
    minHeight: 260
  },
  liveStats: {
    flex: 1,
    paddingLeft: 12
  },
  chargingBadge: {
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "rgba(56, 226, 76, 0.15)",
    borderRadius: 14,
    flexDirection: "row",
    marginBottom: 18,
    paddingHorizontal: 13,
    paddingVertical: 10
  },
  chargingBadgeText: {
    color: "#38E24C",
    fontSize: 15,
    fontWeight: "900",
    marginLeft: 8
  },
  statLine: {
    marginBottom: 17
  },
  statLabel: {
    color: "#B9C0CA",
    fontSize: 16,
    marginBottom: 5
  },
  statValue: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "900"
  },
  progressLabelRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 4
  },
  progressLabel: {
    color: "#DDE3EA",
    fontSize: 16,
    fontWeight: "600"
  },
  progressValue: {
    color: "#38E24C",
    fontSize: 17,
    fontWeight: "900"
  },
  progressShell: {
    backgroundColor: "#111A20",
    borderRadius: 16,
    height: 28,
    marginTop: 10,
    overflow: "hidden"
  },
  progressFill: {
    backgroundColor: "#38E24C",
    borderRadius: 16,
    height: "100%"
  },
  rangeText: {
    color: "#B9C0CA",
    fontSize: 15,
    marginTop: 10
  },
  sessionCard: {
    backgroundColor: "#071016",
    borderColor: "#11232D",
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 16,
    padding: 18
  },
  blockTitle: {
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "900"
  },
  sessionGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 22
  },
  infoColumn: {
    flex: 1,
    paddingRight: 8
  },
  infoLabel: {
    color: "#B9C0CA",
    fontSize: 15,
    marginBottom: 8
  },
  infoValue: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "800"
  },
  endButton: {
    alignItems: "center",
    alignSelf: "flex-start",
    borderColor: "#FF303A",
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: "row",
    height: 52,
    justifyContent: "center",
    marginTop: 26,
    paddingHorizontal: 22
  },
  endButtonText: {
    color: "#FF303A",
    fontSize: 17,
    fontWeight: "900",
    marginLeft: 10
  },
  payButton: {
    alignItems: "center",
    backgroundColor: "#FF303A",
    borderRadius: 16,
    flexDirection: "row",
    height: 58,
    justifyContent: "center",
    marginBottom: 18,
    elevation: 6,
    shadowColor: "#FF303A",
    shadowOpacity: 0.28,
    shadowRadius: 16
  },
  payButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "900",
    marginLeft: 10
  },
  successCard: {
    alignItems: "center",
    backgroundColor: "#071016",
    borderColor: "#174328",
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 16,
    padding: 24
  },
  successIcon: {
    alignItems: "center",
    backgroundColor: "#38E24C",
    borderRadius: 38,
    height: 76,
    justifyContent: "center",
    marginBottom: 16,
    width: 76
  },
  successTitle: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "900"
  },
  successText: {
    color: "#38E24C",
    fontSize: 17,
    fontWeight: "700",
    marginTop: 8,
    textAlign: "center"
  },
  transactionCard: {
    backgroundColor: "#071016",
    borderColor: "#11232D",
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 16,
    padding: 18
  },
  transactionHeader: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 22
  },
  redLink: {
    color: "#FF303A",
    fontSize: 16,
    fontWeight: "800"
  },
  transactionRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  transactionText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700"
  },
  transactionSubtext: {
    color: "#B9C0CA",
    fontSize: 15,
    marginTop: 5
  },
  quickActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16
  },
  quickAction: {
    alignItems: "center",
    backgroundColor: "#071016",
    borderColor: "#11232D",
    borderRadius: 14,
    borderWidth: 1,
    flex: 1,
    flexDirection: "row",
    height: 54,
    justifyContent: "center",
    marginHorizontal: 4
  },
  quickActionText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "800",
    marginLeft: 6
  },
  chargerImage: {
    alignItems: "center",
    height: 246,
    justifyContent: "center",
    width: 130
  },
  chargerImageCompact: {
    height: 112,
    width: 78
  },
  chargerPhoto: {
    height: "100%",
    width: "100%"
  },
  bottomNav: {
    alignItems: "center",
    backgroundColor: "#070A0E",
    borderTopColor: "#101820",
    borderTopWidth: 1,
    bottom: 0,
    flexDirection: "row",
    height: 104,
    justifyContent: "space-around",
    left: 0,
    paddingBottom: 24,
    paddingTop: 12,
    position: "absolute",
    right: 0
  },
  navItem: {
    alignItems: "center",
    flex: 1
  },
  navLabel: {
    color: "#B9C0CA",
    fontSize: 14,
    fontWeight: "700",
    marginTop: 6
  },
  navLabelActive: {
    color: "#FF303A"
  },
  homeIndicator: {
    backgroundColor: "#FFFFFF",
    borderRadius: 4,
    bottom: 8,
    height: 5,
    position: "absolute",
    width: 134
  }
});
