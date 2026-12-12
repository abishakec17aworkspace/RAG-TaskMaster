
// import React, { useEffect } from "react";
// import {
//   View,
//   Text,
//   Pressable,
//   StyleSheet,
//   Image,
//   ActivityIndicator,
// } from "react-native";
// import { useRouter } from "expo-router";

// import Landing from "../../assets/images/Kry-Task.png";
// import { useAuth } from "@/context/AuthContext";

// export default function HomeScreen() {
//   const router = useRouter();
//   const { status, checkAuth } = useAuth();

//   // Check whether the user is already logged in
//   useEffect(() => {
//     if (status === "loading") {
//       checkAuth();
//       return;
//     }

//     // Navigate authenticated users to the main app
//     if (status === "authenticated") {
//       router.replace("/(tabs)");
//     }
//   }, [status, checkAuth, router]);

//   const handleGetStarted = () => {
//     router.navigate({
//       pathname: "/(auth)/auth",
//       params: { mode: "login" },
//     });
//   };

//   // Show loading screen while checking authentication
//   if (status === "loading") {
//     return (
//       <View style={styles.loadingContainer}>
//         <ActivityIndicator size="large" color="#f70606" />
//         <Text style={styles.loadingText}>
//           Checking your session...
//         </Text>
//       </View>
//     );
//   }

//   // Show an error if authentication could not be verified
//   if (status === "error") {
//     return (
//       <View style={styles.loadingContainer}>
//         <Text style={styles.loadingText}>
//           Unable to verify your session.
//         </Text>

//         <Pressable
//           onPress={checkAuth}
//           style={styles.retryButton}
//         >
//           <Text style={styles.loginText}>Try Again</Text>
//         </Pressable>
//       </View>
//     );
//   }

//   // Show landing page for unauthenticated users
//   return (
//     <View style={styles.container}>
//       <Image
//         source={Landing}
//         style={styles.backgroundImage}
//         resizeMode="cover"
//       />

//       <Pressable
//         onPress={handleGetStarted}
//         style={styles.loginButton}
//       >
//         <Text style={styles.loginText}>Login</Text>
//       </Pressable>

//       <View style={styles.content}>
//         <Text style={styles.subtitle}>
//           Manage your tasks smarter.
//         </Text>

//         <View style={styles.descriptionContainer}>
//           <Text style={styles.description}>
//             Plan smarter. Stay organized. Get things done.
//             TaskMaster brings your tasks, projects, and
//             priorities together in one place so you can
//             focus on what truly matters.
//           </Text>

//           <Pressable
//             onPress={handleGetStarted}
//             style={styles.arrowButton}
//           >
//             <Text style={styles.arrowText}>↗</Text>
//           </Pressable>
//         </View>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#070707",
//   },

//   backgroundImage: {
//     position: "absolute",
//     width: "100%",
//     height: "100%",
//   },

//   loginButton: {
//     position: "absolute",
//     top: 55,
//     right: 24,
//     zIndex: 2,
//     paddingVertical: 10,
//     paddingHorizontal: 22,
//     borderRadius: 22,
//     backgroundColor: "rgb(20, 20, 20)",
//   },

//   loginText: {
//     color: "#ec0f0faf",
//     fontSize: 14,
//     fontWeight: "600",
//   },

//   content: {
//     position: "absolute",
//     bottom: 60,
//     left: 10,
//     right: 10,
//     paddingHorizontal: 22,
//     paddingVertical: 28,
//     borderRadius: 24,
//   },

//   subtitle: {
//     marginTop: 6,
//     fontSize: 14,
//     color: "#E2E8F0",
//   },

//   descriptionContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//     gap: 15,
//     marginTop: 12,
//   },

//   description: {
//     flex: 1,
//     fontSize: 12,
//     lineHeight: 19,
//     color: "#CBD5E1",
//   },

//   arrowButton: {
//     width: 56,
//     height: 56,
//     borderRadius: 28,
//     backgroundColor: "#f70606",
//     justifyContent: "center",
//     alignItems: "center",
//     elevation: 6,
//   },

//   arrowText: {
//     color: "#FFFFFF",
//     fontSize: 36,
//     fontWeight: "bold",
//   },

//   loadingContainer: {
//     flex: 1,
//     backgroundColor: "#070707",
//     justifyContent: "center",
//     alignItems: "center",
//     gap: 16,
//   },

//   loadingText: {
//     color: "#FFFFFF",
//     fontSize: 14,
//   },

//   retryButton: {
//     paddingVertical: 10,
//     paddingHorizontal: 22,
//     borderRadius: 22,
//     backgroundColor: "#202020",
//   },
// });


// import React from "react";
// import { Redirect } from "expo-router";

// export default function Index() {
//   return <Redirect href={"/(tabs)" as any} />;
// }



import React, { useEffect } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Image,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";

import Landing from "../../assets/images/Kry-Task.png";
import { useAuth } from "@/context/AuthContext";

export default function HomeScreen() {
  const router = useRouter();
  const { status, checkAuth } = useAuth();

  useEffect(() => {
    if (status === "loading") {
      checkAuth();
      return;
    }

    if (status === "authenticated") {
      router.replace("/(tabs)/ai-generation");
    }
  }, [status, checkAuth, router]);

  const handleLogin = () => {
    router.push({
      pathname: "/(auth)/auth",
      params: { mode: "login" },
    });
  };

  if (status === "loading") {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#F04452" />
        <Text style={styles.loadingText}>
          Checking your session...
        </Text>
      </View>
    );
  }

  if (status === "error") {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>
          Unable to verify your session.
        </Text>

        <Pressable
          onPress={checkAuth}
          style={styles.retryButton}
        >
          <Text style={styles.loginText}>Try Again</Text>
        </Pressable>
      </View>
    );
  }

  if (status === "authenticated") {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#F04452" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Image
        source={Landing}
        style={styles.backgroundImage}
        resizeMode="cover"
      />

      <Pressable
        onPress={handleLogin}
        style={styles.loginButton}
      >
        <Text style={styles.loginText}>Login</Text>
      </Pressable>

      <View style={styles.content}>
        <Text style={styles.subtitle}>
          Manage your tasks smarter.
        </Text>

        <View style={styles.descriptionContainer}>
          <Text style={styles.description}>
            Plan smarter. Stay organized. Get things done.
            Kry-Task brings your tasks, projects, and
            priorities together in one place so you can
            focus on what truly matters.
          </Text>

          <Pressable
            onPress={handleLogin}
            style={styles.arrowButton}
          >
            <Text style={styles.arrowText}>↗</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#070707",
  },
  backgroundImage: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },
  loginButton: {
    position: "absolute",
    top: 55,
    right: 24,
    zIndex: 2,
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderRadius: 22,
    backgroundColor: "#141414",
  },
  loginText: {
    color: "#F04452",
    fontSize: 14,
    fontWeight: "600",
  },
  content: {
    position: "absolute",
    bottom: 60,
    left: 10,
    right: 10,
    paddingHorizontal: 22,
    paddingVertical: 28,
    borderRadius: 24,
  },
  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: "#E2E8F0",
  },
  descriptionContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 15,
    marginTop: 12,
  },
  description: {
    flex: 1,
    fontSize: 12,
    lineHeight: 19,
    color: "#CBD5E1",
  },
  arrowButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#F04452",
    justifyContent: "center",
    alignItems: "center",
    elevation: 6,
  },
  arrowText: {
    color: "#FFFFFF",
    fontSize: 36,
    fontWeight: "bold",
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: "#070707",
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
  },
  loadingText: {
    color: "#FFFFFF",
    fontSize: 14,
  },
  retryButton: {
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderRadius: 22,
    backgroundColor: "#202020",
  },
});
