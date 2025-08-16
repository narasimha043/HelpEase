// ChatScreen.js
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  Animated,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

export default function ChatScreen({ navigation, route }) {
  const worker = route?.params?.worker ?? { name: 'Worker', emoji: '👩‍🍳' };

  const [messages, setMessages] = useState([
    {
      id: '1',
      text: `Hi! I am on my way to your place.`,
      sender: 'worker',
      time: getCurrentTime(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [online] = useState(true);
  const flatListRef = useRef(null);

  const dotAnim = useRef(new Animated.Value(0)).current;

  // Comprehensive auto-responses (arrival, work, pricing, comms, emergency, extras)
  const autoResponses = {
    // Arrival & ETA
    'where are you': 'I am nearby, will be there shortly.',
    'when will you arrive': 'I should reach in about 10 minutes.',
    'did you start': 'Yes, I just started from my place.',
    'are you coming': 'Absolutely, I am on my way!',
    'got delayed': 'Sorry, got stuck in traffic, but will reach soon.',
    'how much time': 'Around 10-15 minutes more.',
    'can you come early': 'I will try my best to reach earlier.',
    'job location': 'I have your location from the booking details.',
    'reached': 'Not yet, but almost there!',
    'need more time': 'I may take an extra 5-10 minutes.',
    'start now': 'Yes, starting immediately.',

    // Work & tools
    'bring tools': 'Yes, I have all the required tools with me.',
    'bring materials': 'Yes, I will bring all necessary materials.',
    'do you have experience': 'Yes, I have experience with similar work.',
    'how long will the work take': 'It should take around 1-2 hours depending on the details.',
    'can you handle extra work': 'Yes, I can handle extra work — extra charges may apply.',
    'can you work in rain': 'Yes, I can work in rain with necessary precautions.',
    'need ladder': 'I can bring a ladder if required.',
    'need electric supply': 'Please confirm if electricity will be available at location.',

    // Pricing & payment
    'what is the cost': 'The cost is as per our booking confirmation.',
    'is there any discount': 'Currently, prices are fixed as per the booking.',
    'do i need to pay advance': 'No advance is needed unless specified in booking.',
    'how to pay': 'You can pay through the app or in cash after completion.',
    'extra charges': 'Any extra charges will be communicated before starting the extra work.',

    // Communication & confirmation
    'confirm booking': 'Yes, your booking is confirmed from my side.',
    'can you send contact number': 'You can contact me directly through this chat.',
    'can you share your photo': 'For security, my photo is available in the profile section.',
    'resend booking details': 'I have the booking details and will follow them.',
    'share location': 'Please share the exact pin if there is any change in location.',

    // Emergency & reschedule
    'can we reschedule': 'Yes, please suggest your preferred time and I will try to accommodate.',
    'cancel booking': 'You can cancel anytime from the booking details page.',
    'urgent help': 'I will try to reach as soon as possible in case of urgency.',
    'wrong location': 'Please send me the correct location here.',
    'can you bring someone': 'Yes, I can bring extra help if required (may be extra cost).',
    'safety concern': 'Please let me know the concern — safety is our priority.',

    // Misc / Extras
    'service included': 'The services included are listed in the booking confirmation.',
    'materials included': 'Materials included (if any) are shown in booking summary.',
    'holiday availability': 'I can work on weekends; please confirm if you need a specific day.',
    'feedback': 'You can leave feedback in the app after the job is completed.',
    'contact support': 'If you need help, contact support through the Help section in the app.',
  };

  // Typing animation start/stop handling
  useEffect(() => {
    let anim;
    if (isTyping) {
      anim = Animated.loop(
        Animated.sequence([
          Animated.timing(dotAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
          Animated.timing(dotAnim, { toValue: 0, duration: 300, useNativeDriver: true }),
        ])
      );
      anim.start();
    }
    return () => {
      if (anim) anim.stop();
    };
  }, [isTyping, dotAnim]);

  // Autoscroll to bottom when messages change
  useEffect(() => {
    if (flatListRef.current) {
      flatListRef.current.scrollToEnd({ animated: true });
    }
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg = {
      id: Date.now().toString(),
      text: input.trim(),
      sender: 'user',
      time: getCurrentTime(),
    };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    Keyboard.dismiss();
    triggerAutoReply(userMsg.text);
  };

  const triggerAutoReply = (userText) => {
    if (!userText) return;
    const normalized = userText.toLowerCase();

    // Find the best matching key (contains)
    const matchKey = Object.keys(autoResponses).find(key => normalized.includes(key));
    if (matchKey) {
      setIsTyping(true);
      setTimeout(() => {
        setMessages(prev => [
          ...prev,
          {
            id: Date.now().toString(),
            text: autoResponses[matchKey],
            sender: 'worker',
            time: getCurrentTime(),
          },
        ]);
        setIsTyping(false);
      }, 1200);
    } else {
      // Optional: friendly default reply for unmatched queries
      // Comment out next block if you prefer silence on unmatched queries
      setIsTyping(true);
      setTimeout(() => {
        setMessages(prev => [
          ...prev,
          {
            id: Date.now().toString(),
            text: "Thanks — I received your message. I'll respond shortly.",
            sender: 'worker',
            time: getCurrentTime(),
          },
        ]);
        setIsTyping(false);
      }, 1500);
    }
  };

  const renderMessage = ({ item }) => {
    const isUser = item.sender === 'user';
    return (
      <View
        style={[
          styles.messageContainer,
          isUser ? styles.messageRowUser : styles.messageRowWorker,
        ]}
      >
        <Animated.View
          style={[
            styles.messageBubble,
            isUser ? styles.userBubble : styles.workerBubble,
          ]}
        >
          <Text style={[styles.messageText, isUser ? styles.userText : styles.workerText]}>
            {item.text}
          </Text>
          <Text style={styles.messageTime}>{item.time}</Text>
        </Animated.View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Header */}
      <LinearGradient colors={['#2563eb', '#1d4ed8']} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>

        <View style={styles.headerInfo}>
          <Text style={styles.headerName}>
            {worker.emoji} {worker.name}
          </Text>
          <Text style={styles.headerStatus}>{online ? '🟢 Online' : '⚪ Offline'}</Text>
        </View>
      </LinearGradient>

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderMessage}
        contentContainerStyle={styles.chatList}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
      />

      {/* Typing indicator */}
      {isTyping && (
        <View style={styles.typingIndicator}>
          <Text style={styles.typingText}>{worker.name} is typing</Text>
          <Animated.Text style={[styles.dot, { opacity: dotAnim }]}>...</Animated.Text>
        </View>
      )}

      {/* Input area */}
      <View style={styles.inputBar}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Type a message..."
          placeholderTextColor="#94a3b8"
          returnKeyType="send"
          onSubmitEditing={sendMessage}
        />
        <TouchableOpacity style={styles.sendButton} onPress={sendMessage} accessibilityRole="button">
          <Text style={styles.sendText}>➤</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

// Utility: nicely formatted time
function getCurrentTime() {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f7fbff' },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    paddingTop: Platform.OS === 'ios' ? 50 : 14,
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  backButton: { marginRight: 12 },
  backArrow: { fontSize: 22, color: '#fff' },
  headerInfo: { flexDirection: 'column' },
  headerName: { fontSize: 18, fontWeight: '800', color: '#fff' },
  headerStatus: { fontSize: 13, color: '#d1fae5', marginTop: 2 },

  chatList: { paddingVertical: 12, paddingHorizontal: 14, paddingBottom: 8 },

  // message rows
  messageContainer: { marginBottom: 10, maxWidth: '85%' },
  messageRowUser: { alignSelf: 'flex-end' },
  messageRowWorker: { alignSelf: 'flex-start' },

  messageBubble: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  userBubble: { backgroundColor: '#2563eb', borderBottomRightRadius: 4 },
  workerBubble: { backgroundColor: '#ffffff', borderBottomLeftRadius: 4, borderWidth: 1, borderColor: '#eef2ff' },

  messageText: { fontSize: 15, lineHeight: 20 },
  userText: { color: '#fff' },
  workerText: { color: '#111827' },

  messageTime: { fontSize: 10, color: '#6b7280', marginTop: 6, textAlign: 'right' },

  typingIndicator: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingBottom: 8 },
  typingText: { fontSize: 13, color: '#6b7280', marginRight: 8 },
  dot: { fontSize: 18, color: '#6b7280' },

  inputBar: {
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderTopWidth: 1,
    borderTopColor: '#e6eefc',
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: Platform.OS === 'ios' ? 10 : 6,
    paddingHorizontal: 14,
    color: '#111827',
    backgroundColor: '#f3f7ff',
    borderRadius: 20,
    marginRight: 10,
  },
  sendButton: {
    backgroundColor: '#2563eb',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendText: { color: '#fff', fontSize: 18 },
});
