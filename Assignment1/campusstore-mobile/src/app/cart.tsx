import { useRouter } from 'expo-router';
import React from 'react';
import {
    Alert,
    FlatList,
    Pressable,
    SafeAreaView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { CartItemRow } from '../components/CartItemRow';
import { useCart } from '../context/CartContext';

export default function CartScreen() {
    const router = useRouter();
    const {
        cartItems,
        totalItems,
        totalAmount,
        addToCart,
        decrementQuantity,
        removeFromCart,
        clearCart,
    } = useCart();

    const handleClearCart = () => {
        Alert.alert(
            'Clear Cart',
            'Are you sure you want to remove all items from your cart?',
            [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Clear Cart', style: 'destructive', onPress: clearCart },
            ]
        );
    };

    const handleCheckout = () => {
        const orderId = `CS-${Math.floor(1000 + Math.random() * 9000)}`;
        const itemsSnapshot = String(totalItems);
        const totalSnapshot = totalAmount.toFixed(2);

        Alert.alert(
            'Confirm Order',
            `Place order for ${totalItems} ${totalItems === 1 ? 'item' : 'items'} totaling ₹${totalSnapshot}?`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Place Order',
                    onPress: () => {
                        clearCart();
                        router.replace({
                            pathname: '/order-confirmed' as any,
                            params: {
                                orderId,
                                items: itemsSnapshot,
                                total: totalSnapshot,
                            },
                        });
                    },
                },
            ]
        );
    };

    if (cartItems.length === 0) {
        return (
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyTitle}>Your cart is empty</Text>
                    <Text style={styles.emptySubtitle}>
                        Add notebooks, snacks, or campus essentials to see them here.
                    </Text>
                    <Pressable
                        style={styles.startShoppingBtn}
                        onPress={() => router.replace('/')}
                        accessibilityRole="button"
                        accessibilityLabel="Start shopping"
                    >
                        <Text style={styles.startShoppingText}>Start Shopping</Text>
                    </Pressable>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.headerRow}>
                <Text style={styles.headerTitle}>
                    Your Cart ({cartItems.length} {cartItems.length === 1 ? 'row' : 'rows'})
                </Text>
                <Pressable
                    onPress={handleClearCart}
                    style={styles.clearBtn}
                    accessibilityRole="button"
                    accessibilityLabel="Clear all items from cart"
                >
                    <Text style={styles.clearBtnText}>Clear Cart</Text>
                </Pressable>
            </View>

            <FlatList
                data={cartItems}
                keyExtractor={(item) => item.product.id}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <CartItemRow
                        item={item}
                        onIncrement={() => addToCart(item.product)}
                        onDecrement={() => decrementQuantity(item.product.id)}
                        onRemove={() => removeFromCart(item.product.id)}
                    />
                )}
            />

            <View style={styles.footer}>
                <View>
                    <Text style={styles.footerCount}>
                        {totalItems} {totalItems === 1 ? 'unit' : 'units'} total
                    </Text>
                    <Text style={styles.footerTotal}>₹{totalAmount.toFixed(2)}</Text>
                </View>

                <Pressable
                    style={styles.continueBtn}
                    onPress={handleCheckout}
                    accessibilityRole="button"
                    accessibilityLabel="Proceed to checkout"
                >
                    <Text style={styles.continueBtnText}>Checkout →</Text>
                </Pressable>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingTop: 14,
        paddingBottom: 10,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: '#0F172A',
    },
    clearBtn: {
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 8,
        backgroundColor: '#FEE2E2',
    },
    clearBtnText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#B91C1C',
    },
    listContent: {
        paddingHorizontal: 16,
        paddingBottom: 20,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#E2E8F0',
        paddingHorizontal: 16,
        paddingVertical: 14,
    },
    footerCount: {
        fontSize: 12,
        fontWeight: '600',
        color: '#64748B',
    },
    footerTotal: {
        fontSize: 20,
        fontWeight: '800',
        color: '#0F172A',
        marginTop: 2,
    },
    continueBtn: {
        backgroundColor: '#1D4ED8',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 10,
    },
    continueBtnText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '700',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    emptyTitle: {
        fontSize: 22,
        fontWeight: '800',
        color: '#0F172A',
        marginBottom: 8,
    },
    emptySubtitle: {
        fontSize: 14,
        color: '#64748B',
        textAlign: 'center',
        marginBottom: 24,
    },
    startShoppingBtn: {
        backgroundColor: '#1D4ED8',
        paddingHorizontal: 22,
        paddingVertical: 12,
        borderRadius: 10,
    },
    startShoppingText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '700',
    },
});