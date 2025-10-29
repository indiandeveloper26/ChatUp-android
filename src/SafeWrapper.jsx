import React from "react";
import { View, Text } from "react-native";

export function ErrorFallback({ error }) {
    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 }}>
            <Text style={{ fontSize: 16, fontWeight: 'bold', color: 'red' }}>⚠️ Something went wrong!</Text>
            <Text>{error.message}</Text>
        </View>
    );
}

// Higher Order Component (HOC) for safe rendering
export function withSafe(Component) {
    return function SafeComponent(props) {
        try {
            return <Component {...props} />;
        } catch (e) {
            console.warn("⚠️ Error in component:", Component.name, e.message);
            return (
                <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                    <Text>⚠️ Component Error: {Component.name}</Text>
                </View>
            );
        }
    };
}
