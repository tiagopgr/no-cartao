import React from 'react';
import { Screen, Text, Container, Card } from '@/components';
import { useTheme } from '@/context/ThemeContext';
import { StyleSheet, View, ScrollView } from 'react-native';

export default function DashboardScreen() {
  const { theme } = useTheme();
  const styles = StyleSheet.create({
    cardTitle: {
      color: theme.colors.text_secondary,
      fontSize: theme.typography.fontSizes.body,
      fontWeight: theme.typography.fontWeights.medium,
      marginBottom: theme.spacing.sm,
    },
    cardValue: {
      color: theme.colors.primary,
      fontSize: theme.typography.fontSizes.h4,
      fontWeight: theme.typography.fontWeights.bold,
    },
    recentActivityCard: {
      padding: theme.spacing.md,
      width: '100%',
    },
    sectionTitle: {
      alignSelf: 'flex-start',
      marginBottom: theme.spacing.md,
      marginTop: theme.spacing.lg,
    },
    totalizerCard: {
      alignItems: 'center',
      flex: 1,
      justifyContent: 'center',
      marginHorizontal: theme.spacing.xs,
      paddingVertical: theme.spacing.lg,
    },
    totalizerCardsRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: theme.spacing.md,
      width: '100%',
    },
  });

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <Container>
          <View style={styles.totalizerCardsRow}>
            <Card style={styles.totalizerCard}>
              <Text style={styles.cardTitle}>Total Gasto</Text>
              <Text style={styles.cardValue}>R$ 1.234,56</Text>
            </Card>
            <Card style={styles.totalizerCard}>
              <Text style={styles.cardTitle}>Cartões Ativos</Text>
              <Text style={styles.cardValue}>3</Text>
            </Card>
          </View>

          <View style={styles.totalizerCardsRow}>
            <Card style={styles.totalizerCard}>
              <Text style={styles.cardTitle}>Próximos Pagamentos</Text>
              <Text style={styles.cardValue}>R$ 500,00</Text>
            </Card>
            <Card style={styles.totalizerCard}>
              <Text style={styles.cardTitle}>Compras Pendentes</Text>
              <Text style={styles.cardValue}>2</Text>
            </Card>
          </View>

          <Text
            fontSize={theme.typography.fontSizes.h4}
            fontWeight="bold"
            style={styles.sectionTitle}
          >
            Atividade Recente
          </Text>
          <Card style={styles.recentActivityCard}>
            <Text>Nenhuma atividade recente.</Text>
          </Card>
        </Container>
      </ScrollView>
    </Screen>
  );
}
