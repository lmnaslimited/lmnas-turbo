"use client";

import { Document, Link, Page, Text, View } from "@react-pdf/renderer";

import {
  TbenefitPdfContent,
  TbenefitPdfData,
} from "@repo/middleware/types";

type TBenefitPdfDocumentProps = {
  idData: TbenefitPdfData;
  idContent: TbenefitPdfContent;
};

const styles = {
  page: {
    padding: 40,
    fontSize: 10,
    lineHeight: 1.5,
    fontFamily: "Helvetica",
    backgroundColor: "#ffffff",
    color: "#111827",
  },

  sectionTitle: {
    fontSize: 17,
    marginBottom: 12,
    fontWeight: 700 as const,
    color: "#111827",
  },

  subsectionTitle: {
    fontSize: 12,
    marginBottom: 8,
    fontWeight: 700 as const,
    color: "#111827",
  },

  bodyText: {
    fontSize: 10,
    lineHeight: 1.6,
    color: "#374151",
  },

  mutedText: {
    fontSize: 9,
    color: "#6b7280",
    lineHeight: 1.5,
  },

  card: {
    padding: 14,
    backgroundColor: "#f9fafb",
    borderRadius: 7,
    marginBottom: 12,
  },

metricCard: {
  width: "31.5%",
  padding: 10,
  backgroundColor: "#f3f4f6",
  borderRadius: 7,
  marginBottom: 10,
},

  metricLabel: {
    fontSize: 9,
    color: "#6b7280",
    marginBottom: 5,
  },

  metricValue: {
    fontSize: 17,
    fontWeight: 700 as const,
    color: "#111827",
  },

  tableHeader: {
    flexDirection: "row" as const,
    backgroundColor: "#1f2937",
    paddingVertical: 9,
    paddingHorizontal: 5,
    color: "#ffffff",
  },

  tableRow: {
    flexDirection: "row" as const,
    paddingVertical: 9,
    paddingHorizontal: 5,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
    alignItems: "center" as const,
  },

  tableHeaderText: {
    fontSize: 8,
    fontWeight: 700 as const,
    color: "#ffffff",
  },

  tableCell: {
    fontSize: 8,
    color: "#374151",
  },

  button: {
    backgroundColor: "#2563eb",
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 6,
    alignSelf: "flex-start" as const,
    marginTop: 14,
  },

  buttonText: {
    color: "#ffffff",
    fontSize: 10,
    textDecoration: "none" as const,
  },
};

const formatNumber = (value: number, decimals = 2) =>
  Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });

const formatMinutes = (minutes: number) => {
  if (minutes < 60) {
    return `${formatNumber(minutes)} min`;
  }

  const hours = minutes / 60;

  return `${formatNumber(hours)} hrs`;
};

const formatRange = (
  range: { min: number; max: number },
  suffix = ""
) => {
  return `${formatNumber(range.min)}${suffix} – ${formatNumber(
    range.max
  )}${suffix}`;
};

const formatTimeRange = (range: { min: number; max: number }) => {
  return `${formatMinutes(range.min)} – ${formatMinutes(range.max)}`;
};


/**
 * Compares manual quotation time with estimated LENS CPQ processing time.
 * Both bars use the same scale; the CPQ duration is also stated numerically
 * so the small proportional bar remains understandable.
 */
function QuotationTimeChart(idProps: {
  manualMinutes: number;
  cpqMinMinutes: number;
  cpqMaxMinutes: number;
}) {
  const LManualMinutes = Math.max(0, idProps.manualMinutes);
  const LCpqMaxMinutes = Math.max(0, idProps.cpqMaxMinutes);
  const LCpqWidthPercentage =
    LManualMinutes > 0
      ? Math.min(100, (LCpqMaxMinutes / LManualMinutes) * 100)
      : 0;

  return (
    <View
      style={{
        padding: 14,
        marginTop: 4,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: "#e5e7eb",
        borderRadius: 8,
      }}
      wrap={false}
    >
      <Text style={styles.subsectionTitle}>
        Quotation Processing Time Comparison
      </Text>
      <Text style={{ ...styles.mutedText, marginBottom: 12 }}>
        Manual and LENS CPQ times are shown against the same scale.
      </Text>

      <View style={{ marginBottom: 12 }}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 5,
          }}
        >
          <Text style={styles.bodyText}>Current manual process</Text>
          <Text style={{ ...styles.bodyText, fontWeight: 700 }}>
            {formatMinutes(LManualMinutes)}
          </Text>
        </View>
        <View
          style={{
            height: 13,
            width: "100%",
            backgroundColor: "#e5e7eb",
            borderRadius: 7,
            overflow: "hidden",
          }}
        >
          <View
            style={{
              height: 13,
              width: "100%",
              backgroundColor: "#64748b",
              borderRadius: 7,
            }}
          />
        </View>
      </View>

      <View style={{ marginBottom: 10 }}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 5,
          }}
        >
          <Text style={styles.bodyText}>Estimated LENS CPQ process</Text>
          <Text style={{ ...styles.bodyText, fontWeight: 700, color: "#15803d" }}>
            {formatTimeRange({
              min: idProps.cpqMinMinutes,
              max: idProps.cpqMaxMinutes,
            })}
          </Text>
        </View>
        <View
          style={{
            height: 13,
            width: "100%",
            backgroundColor: "#e5e7eb",
            borderRadius: 7,
            overflow: "hidden",
          }}
        >
          <View
            style={{
              height: 13,
              width: `${LCpqWidthPercentage}%`,
              minWidth: LCpqWidthPercentage > 0 ? 2 : 0,
              backgroundColor: "#16a34a",
              borderRadius: 7,
            }}
          />
        </View>
      </View>

      <View
        style={{
          padding: 10,
          marginTop: 5,
          backgroundColor: "#f0fdf4",
          borderRadius: 6,
        }}
      >
        <Text style={{ fontSize: 9, color: "#166534", fontWeight: 700 }}>
          LENS CPQ estimated processing time
        </Text>
        <Text style={{ fontSize: 15, color: "#15803d", fontWeight: 700 }}>
          {formatTimeRange({
            min: idProps.cpqMinMinutes,
            max: idProps.cpqMaxMinutes,
          })}
        </Text>
        <Text style={{ fontSize: 8, color: "#4b5563", marginTop: 3 }}>
          The CPQ bar is proportionally small because both processes use the
          same time scale.
        </Text>
      </View>
    </View>
  );
}

export function BenefitPdfDocument({
  idData,
  idContent,
}: TBenefitPdfDocumentProps) {
  const isRoiCalculator = idData.benefitType === "roi_calculator";

  const LResult = idData.result;
  const LMetrics = LResult?.metrics;
  const LOverall = LMetrics?.overall;

  const LScore = Number(LResult?.score || 0);

  const LReportDate = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <Document>
      <Page size="A4" style={styles.page} wrap>

        {/* HEADER */}
        <View style={{ marginBottom: 28 }}>
          <Text
            style={{
              fontSize: 23,
              marginBottom: 12,
              fontWeight: 700,
            }}
          >
            {idContent?.header?.title}
          </Text>

          <Text
            style={{
              fontSize: 11,
              marginBottom: 7,
              color: "#4b5563",
            }}
          >
            {idContent?.header?.subtitle}
          </Text>

          <Text style={styles.mutedText}>
            {idContent?.header?.highlight}: {LReportDate}
          </Text>
        </View>

        {/* ROI REPORT */}
        {isRoiCalculator && LMetrics && LOverall ? (
          <>
            {/* EXECUTIVE SUMMARY */}
            <View style={{ marginBottom: 24 }}>
              <Text style={styles.sectionTitle}>
                Executive Summary
              </Text>

              <View
                style={{
                  padding: 16,
                  backgroundColor: "#eff6ff",
                  borderRadius: 8,
                  borderLeftWidth: 4,
                  borderLeftColor: "#2563eb",
                }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    marginBottom: 8,
                    color: "#1e40af",
                  }}
                >
                  Estimated Quotation Time Reduction
                </Text>

                <Text
                  style={{
                    fontSize: 27,
                    fontWeight: 700,
                    color: "#1d4ed8",
                    marginBottom: 12,
                    lineHeight: 1.2,
                  }}
                >
                  {formatRange(
                    LOverall.overallImprovementPercentage,
                    "%"
                  )}
                </Text>

                <View style={{ marginTop: 4 }}>
                  <Text
                    style={{
                      ...styles.bodyText,
                      fontSize: 9,
                      lineHeight: 1.7,
                    }}
                  >
                    {LResult?.summary}
                  </Text>
                </View>
              </View>
            </View>

            {/* CUSTOMER INPUTS */}
            <View style={{ marginBottom: 22 }}>
              <Text style={styles.sectionTitle}>
                Your Current Process
              </Text>

                    <View
                      style={{
                        flexDirection: "row",
                        flexWrap: "nowrap",
                        justifyContent: "space-between",
                        alignItems: "stretch",
                      }}
                    >                
                  <View style={styles.metricCard}>
                  <Text style={styles.metricLabel}>
                    Manual Quotation Preparation
                  </Text>

                  <Text style={styles.metricValue}>
                    {formatNumber(
                      LMetrics.customerInputs.totalQuotePreparationTime
                    )}{" "}
                    days
                  </Text>
                </View>

                <View style={styles.metricCard}>
                  <Text style={styles.metricLabel}>
                    Monthly Quotation Volume
                  </Text>

                  <Text style={styles.metricValue}>
                    {formatNumber(
                      LMetrics.customerInputs.monthlyQuoteVolume,
                      0
                    )}
                  </Text>
                </View>

                <View style={styles.metricCard}>
                  <Text style={styles.metricLabel}>
                    Employees Involved
                  </Text>

                  <Text style={styles.metricValue}>
                    {formatNumber(
                      LMetrics.customerInputs.employeesInvolved,
                      0
                    )}
                  </Text>
                </View>
              </View>
            </View>

            {/* OVERALL ROI */}
            <View style={{ marginBottom: 24 }}>
              <Text style={styles.sectionTitle}>
                Estimated Business Impact
              </Text>

              <View style={styles.card}>
                <Text style={styles.metricLabel}>
                  Current Manual Quotation Time
                </Text>

                <Text style={styles.metricValue}>
                  {formatMinutes(
                    LOverall.manualQuotationTimeMinutes
                  )}
                </Text>
              </View>

              <View style={styles.card}>
                <Text style={styles.metricLabel}>
                  Estimated LENS CPQ Processing Time
                </Text>

                <Text style={styles.metricValue}>
                  {formatTimeRange(
                    LOverall.lensCpqQuotationTimeMinutes
                  )}
                </Text>
              </View>

              <View style={styles.card}>
                <Text style={styles.metricLabel}>
                  Estimated Time Saved Per Quotation
                </Text>

                <Text
                  style={{
                    fontSize: 19,
                    fontWeight: 700,
                    color: "#15803d",
                  }}
                >
                  {formatTimeRange(
                    LOverall.timeSavedPerQuotationMinutes
                  )}
                </Text>
              </View>

              <QuotationTimeChart
                manualMinutes={LOverall.manualQuotationTimeMinutes}
                cpqMinMinutes={LOverall.lensCpqQuotationTimeMinutes.min}
                cpqMaxMinutes={LOverall.lensCpqQuotationTimeMinutes.max}
              />

              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginTop: 4,
                }}
              >
                <View
                  style={{
                    width: "48%",
                    padding: 13,
                    backgroundColor: "#ecfdf5",
                    borderRadius: 7,
                  }}
                >
                  <Text style={styles.metricLabel}>
                    Monthly Time Saved
                  </Text>

                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: 700,
                      color: "#15803d",
                    }}
                  >
                    {formatRange(
                      LOverall.monthlyTimeSavedHours,
                      " hrs"
                    )}
                  </Text>
                </View>

                <View
                  style={{
                    width: "48%",
                    padding: 13,
                    backgroundColor: "#ecfdf5",
                    borderRadius: 7,
                  }}
                >
                  <Text style={styles.metricLabel}>
                    Annual Time Saved
                  </Text>

                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: 700,
                      color: "#15803d",
                    }}
                  >
                    {formatRange(
                      LOverall.annualTimeSavedHours,
                      " hrs"
                    )}
                  </Text>
                </View>
              </View>
            </View>

            {/* STAGE COMPARISON */}
            <View style={{ marginBottom: 24 }}>
              <Text style={styles.sectionTitle}>
                Stage-by-Stage Quotation Comparison
              </Text>

              <Text
                style={{
                  ...styles.mutedText,
                  marginBottom: 12,
                }}
              >
                Manual preparation time is allocated proportionally
                across the quotation stages using predefined stage
                weights. LENS CPQ timings are based on predefined
                processing-time assumptions.
              </Text>

              {/* TABLE HEADER */}
              <View style={styles.tableHeader} wrap={false}>
                <View style={{ width: "29%" }}>
                  <Text style={styles.tableHeaderText}>
                    Activity
                  </Text>
                </View>

                <View style={{ width: "18%" }}>
                  <Text style={styles.tableHeaderText}>
                    Manual
                  </Text>
                </View>

                <View style={{ width: "18%" }}>
                  <Text style={styles.tableHeaderText}>
                    LENS CPQ
                  </Text>
                </View>

                <View style={{ width: "20%" }}>
                  <Text style={styles.tableHeaderText}>
                    Time Saved
                  </Text>
                </View>

                <View style={{ width: "15%" }}>
                  <Text style={styles.tableHeaderText}>
                    Improvement
                  </Text>
                </View>
              </View>

              {/* TABLE ROWS */}
              {LMetrics.stageComparison.map((stage, index) => (
                <View
                  key={`${stage.activity}-${index}`}
                  style={styles.tableRow}
                  wrap={false}
                >
                  <View style={{ width: "29%", paddingRight: 4 }}>
                    <Text style={styles.tableCell}>
                      {stage.activity}
                    </Text>
                  </View>

                  <View style={{ width: "18%" }}>
                    <Text style={styles.tableCell}>
                      {formatMinutes(stage.manualTimeMinutes)}
                    </Text>
                  </View>

                  <View style={{ width: "18%" }}>
                    <Text style={styles.tableCell}>
                      {formatTimeRange(stage.lensCpqTimeMinutes)}
                    </Text>
                  </View>

                  <View style={{ width: "20%" }}>
                    <Text style={styles.tableCell}>
                      {formatTimeRange(stage.timeSavedMinutes)}
                    </Text>
                  </View>

                  <View style={{ width: "15%" }}>
                    <Text
                      style={{
                        ...styles.tableCell,
                        color: "#15803d",
                        fontWeight: 700,
                      }}
                    >
                      {formatRange(
                        stage.improvementPercentage,
                        "%"
                      )}
                    </Text>
                  </View>
                </View>
              ))}
            </View>

            {/* CALCULATION METHODOLOGY */}
            <View style={{ marginBottom: 24 }}>
              <Text style={styles.sectionTitle}>
                Calculation Methodology
              </Text>

              <View style={styles.card}>
                <Text style={styles.subsectionTitle}>
                  Calculation Assumptions
                </Text>

                <Text style={styles.bodyText}>
                  • Working minutes per day:{" "}
                  {formatNumber(
                    LMetrics.assumptions.workingMinutesPerDay,
                    0
                  )}
                </Text>

                <Text style={styles.bodyText}>
                  • CPQ timing method:{" "}
                  {LMetrics.assumptions.cpqTimeMethod}
                </Text>
              </View>

              <Text style={styles.mutedText}>
                Stage-level manual timings are estimates derived
                proportionally from the total quotation preparation
                time. They are not independently measured timings.
                Actual results may vary depending on quotation
                complexity and workflow.
              </Text>
            </View>


          </>
        ) : (
          <>
            {/* GENERIC BENEFIT REPORT */}
            {idContent?.sections?.map((section, index) => (
              <View key={index} style={{ marginBottom: 24 }}>
                <Text style={styles.sectionTitle}>
                  {section.header?.title}
                </Text>

                {section.list?.map((item, i) => (
                  <Text
                    key={i}
                    style={{
                      ...styles.bodyText,
                      marginBottom: 10,
                    }}
                  >
                    {item.description}
                  </Text>
                ))}
              </View>
            ))}

            {/* USER RESPONSES */}
            <View style={{ marginBottom: 20 }}>
              <Text style={styles.sectionTitle}>
                {idContent?.performanceAndUserAnswer?.subtitle}
              </Text>

              {Object.entries(idData?.answers || {}).map(
                ([question, answer]) => {
                  const formattedQuestion = question
                    .replace(/([A-Z])/g, " $1")
                    .replace(/^./, (str) => str.toUpperCase());

                  return (
                    <View key={question} style={{ marginBottom: 8 }}>
                      <Text style={styles.bodyText}>
                        <Text style={{ fontWeight: 700 }}>
                          {formattedQuestion}:
                        </Text>{" "}
                        {String(answer)}
                      </Text>
                    </View>
                  );
                }
              )}
            </View>

            {/* PERFORMANCE INDICATORS */}
            <View style={{ marginBottom: 30 }}>
              <Text style={styles.sectionTitle}>
                {idContent?.performanceAndUserAnswer?.title}
              </Text>

              {idContent?.performanceAndUserAnswer?.list?.map(
                (item, index) => {
                  const percentage = Math.min(
                    100,
                    Math.max(
                      0,
                      Number(item.description?.replace("%", "") || 0)
                    )
                  );

                  return (
                    <View key={index} style={{ marginBottom: 12 }}>
                      <View
                        style={{
                          flexDirection: "row",
                          justifyContent: "space-between",
                          marginBottom: 7,
                        }}
                      >
                        <Text style={styles.bodyText}>
                          {item.label}
                        </Text>

                        <Text style={styles.bodyText}>
                          {item.description}
                        </Text>
                      </View>

                      <View
                        style={{
                          height: 10,
                          width: "100%",
                          backgroundColor: "#e5e7eb",
                          borderRadius: 10,
                          overflow: "hidden",
                        }}
                      >
                        <View
                          style={{
                            width: `${percentage}%`,
                            height: "100%",
                            backgroundColor: "#2563eb",
                          }}
                        />
                      </View>
                    </View>
                  );
                }
              )}
            </View>

            {/* ANALYSIS */}
            <View style={{ marginBottom: 28 }}>
              <Text style={styles.sectionTitle}>
                {idContent?.analysis?.title}
              </Text>

              {idContent?.analysis?.list?.map((item, index) => (
                <Text
                  key={index}
                  style={{
                    ...styles.bodyText,
                    marginBottom: 10,
                  }}
                >
                  {item.description}
                </Text>
              ))}
            </View>

            {/* SCORE OVERVIEW */}
            <View style={{ marginBottom: 32 }}>
              <Text style={styles.sectionTitle}>
                {idContent?.scoreOverview?.title}
              </Text>

              <Text
                style={{
                  fontSize: 38,
                  marginBottom: 15,
                  fontWeight: 700,
                }}
              >
                {LScore}%
              </Text>

              <View
                style={{
                  height: 12,
                  width: "100%",
                  backgroundColor: "#e5e7eb",
                  borderRadius: 10,
                  overflow: "hidden",
                }}
              >
                <View
                  style={{
                    width: `${Math.min(100, Math.max(0, LScore))}%`,
                    height: "100%",
                    backgroundColor: "#2563eb",
                  }}
                />
              </View>

              <Text style={{ ...styles.mutedText, marginTop: 10 }}>
                {idContent?.scoreOverview?.subtitle}
              </Text>
            </View>
          </>
        )}

        {/* RECOMMENDATION / NEXT STEPS */}
        {isRoiCalculator ? (
          <View style={{ marginBottom: 24 }}>
            <Text style={styles.sectionTitle}>{idContent.nextSteps.header.title}</Text>
            <View
              style={{
                padding: 15,
                backgroundColor: "#f0fdf4",
                borderRadius: 7,
                borderLeftWidth: 4,
                borderLeftColor: "#16a34a",
                marginBottom: 12,
              }}
            >
              <Text style={styles.bodyText}>
                {idContent?.nextSteps?.title}
              </Text>
            </View>

            {idContent?.nextSteps?.list?.map((item, index) => (
              <Text
                key={index}
                style={{
                  ...styles.bodyText,
                  marginBottom: 7,
                }}
              >
                • {item.description}
              </Text>
            ))}
          </View>
        ) : (
          <View style={{ marginBottom: 28 }}>
            <Text style={styles.sectionTitle}>
              {idContent?.nextSteps?.header?.title}
            </Text>

            {idContent?.nextSteps?.list?.map((item, index) => (
              <Text
                key={index}
                style={{
                  ...styles.bodyText,
                  marginBottom: 7,
                }}
              >
                • {item.description}
              </Text>
            ))}
          </View>
        )}

        {/* CTA SECTION */}
        <View
          style={{
            marginTop: 10,
            marginBottom: 30,
            padding: 20,
            backgroundColor: "#f3f4f6",
            borderRadius: 10,
          }}
        >
          <Text style={styles.sectionTitle}>
            {idContent?.ctaSection?.header?.title}
          </Text>

          {idContent?.ctaSection?.list?.map((item, index) => (
            <Text
              key={index}
              style={{
                ...styles.bodyText,
                marginBottom: 8,
              }}
            >
              {item.description}
            </Text>
          ))}

          {idContent?.ctaSection?.buttons?.map((button, index) => (
            <Link
              key={index}
              src={button.href ?? "#"}
              style={styles.button}
            >
              <Text style={styles.buttonText}>
                {button.label}
              </Text>
            </Link>
          ))}
        </View>

        {/* FOOTER */}
        <View
          style={{
            marginTop: 25,
            paddingTop: 14,
            borderTopWidth: 1,
            borderTopColor: "#e5e7eb",
          }}
        >
          <Text
            style={{
              fontSize: 11,
              fontWeight: 700,
              marginBottom: 6,
            }}
          >
            {idContent?.footer?.title}
          </Text>

          <Text style={styles.mutedText}>
            {idContent?.footer?.subtitle}
          </Text>
        </View>

      </Page>
    </Document>
  );
}