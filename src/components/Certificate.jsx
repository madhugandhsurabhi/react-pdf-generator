
import { Document, Page, Text, View } from '@react-pdf/renderer'
import React from 'react'

const Certificate = ({ name, styles }) => {
    return (
        <Document>
            <Page style={styles.page}>
                <View style={styles.border}>
                    
                    <Text style={styles.title}>Certificate of Achievement</Text>
                    <Text style={styles.subtitle}>This certificate is proudly presented to</Text>
                    <Text style={styles.name}>{name || "Your name here"}</Text>
                    <Text style={styles.body}>
                        For outstanding performance and dedication. We celebrate your achievement and wish you continued success.
                    </Text>
                    <View style={styles.footer}>
                        <Text style={styles.signature}>Signature</Text>
                        <Text style={styles.signature}>Director</Text>
                    </View>
                    <Text style={styles.date}>
                        Date: {new Date().toLocaleDateString()}
                    </Text>
                </View>

            </Page>
        </Document>
    )
}

export default Certificate
