# Полный гайд по React Native (максимально полный стартовый пакет)

> Этот файл --- **единый справочник для входа в React Native без
> последующих апдейтов.**\
> Здесь есть всё необходимое: компоненты, навигация, Tailwind,
> TypeScript, архитектура и примеры экранов.

------------------------------------------------------------------------

## 📱 Что такое React Native

React Native --- это фреймворк от Meta для создания кроссплатформенных
мобильных приложений на JavaScript/TypeScript с использованием
React-подхода (компоненты, хуки, декларативный UI).

### Чем отличается от React Web

  React Web           React Native
  ------------------- -------------------------------
  div, span, button   View, Text, Pressable
  CSS                 StyleSheet
  DOM                 Native-компоненты iOS/Android
  Browser             Mobile Runtime

------------------------------------------------------------------------

## 🛠 Быстрый старт (лучший путь)

### Шаг 1 --- Expo (рекомендуется)

``` bash
npx create-expo-app@latest my-app --template blank-typescript
cd my-app
npx expo start
```

### Шаг 2 --- сразу ставим базовый стек

``` bash
npx expo install nativewind react-native-reanimated
npm install tailwindcss@3.3.2
npx tailwindcss init
npm install @react-navigation/native @react-navigation/native-stack
npx expo install react-native-screens react-native-safe-area-context
```

------------------------------------------------------------------------

## 📦 Базовые компоненты (must know)

### View

``` tsx
import { View } from 'react-native';

export default function App() {
  return <View className="flex-1 bg-white" />;
}
```

### Text

``` tsx
import { Text } from 'react-native';

<Text className="text-lg">Привет, мир!</Text>
```

### Image

``` tsx
import { Image } from 'react-native';

<Image 
  source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }} 
  className="w-12 h-12" 
/>
```

### Pressable

``` tsx
import { Pressable, Text } from 'react-native';

<Pressable onPress={() => alert('Нажали!')} className="p-3 bg-blue-500 rounded">
  <Text className="text-white text-center">Нажми меня</Text>
</Pressable>
```

### TextInput

``` tsx
import { TextInput } from 'react-native';

<TextInput 
  placeholder="Введите текст"
  className="border border-gray-300 p-3 rounded"
/>
```

### ScrollView

``` tsx
import { ScrollView, Text } from 'react-native';

<ScrollView className="p-4">
  <Text>Много контента...</Text>
</ScrollView>
```

### FlatList (самый важный список)

``` tsx
import { FlatList, Text, View } from 'react-native';

const data = [
  { id: '1', title: 'Item 1' },
  { id: '2', title: 'Item 2' }
];

<FlatList
  data={data}
  keyExtractor={item => item.id}
  renderItem={({ item }) => (
    <View className="p-3 border-b">
      <Text>{item.title}</Text>
    </View>
  )}
/>
```

------------------------------------------------------------------------

## 🎨 Tailwind в React Native (NativeWind --- ОБЯЗАТЕЛЬНО)

### tailwind.config.js

``` js
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
```

### babel.config.js

``` js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    plugins: ["nativewind/babel"],
  };
};
```

### Пример экрана

``` tsx
import { View, Text } from "react-native";

export default function Home() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold text-blue-600">
        Hello with Tailwind 👋
      </Text>
    </View>
  );
}
```

### Когда использовать StyleSheet вместо Tailwind

Используй StyleSheet если: - сложные анимации, - сложные вычисляемые
стили, - очень большие экраны, - нужна максимальная производительность.

------------------------------------------------------------------------

## 🧭 Навигация (React Navigation --- стандарт)

``` tsx
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text, View } from 'react-native';

const Stack = createNativeStackNavigator();

function Home() {
  return (
    <View className="flex-1 items-center justify-center">
      <Text>Home Screen</Text>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={Home} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
```

------------------------------------------------------------------------

## 🌐 Работа с API (правильный вариант)

``` tsx
import { useEffect, useState } from "react";
import { View, Text, ActivityIndicator } from "react-native";

export default function Posts() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts/1")
      .then(res => res.json())
      .then(json => setData(json))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <ActivityIndicator />;

  return (
    <View className="p-4">
      <Text className="text-lg font-bold">{data.title}</Text>
      <Text>{data.body}</Text>
    </View>
  );
}
```

------------------------------------------------------------------------

## 🗃 Глобальное состояние

### Вариант 1 --- Context API (малые проекты)

``` tsx
import { createContext, useContext, useState } from "react";

const ThemeContext = createContext({
  theme: "light",
  setTheme: (t: string) => {}
});

export const useTheme = () => useContext(ThemeContext);
```

### Вариант 2 --- Redux Toolkit (большие проекты)

``` bash
npm install @reduxjs/toolkit react-redux
```

------------------------------------------------------------------------

## 🧩 TypeScript в React Native (обязательно учить)

Пример типизированного компонента:

``` tsx
type ButtonProps = {
  title: string;
  onPress: () => void;
};

function Button({ title, onPress }: ButtonProps) {
  return (
    <Pressable onPress={onPress} className="bg-blue-500 p-3 rounded">
      <Text className="text-white text-center">{title}</Text>
    </Pressable>
  );
}
```

------------------------------------------------------------------------

## 🏗 Архитектура (FSD --- Feature-Sliced Design)

Рекомендуемая структура:

    src/
     ├── app/
     │   └── App.tsx
     ├── pages/
     │   ├── Home.tsx
     │   └── Profile.tsx
     ├── widgets/
     │   └── Header.tsx
     ├── features/
     │   └── auth/
     │       └── LoginForm.tsx
     ├── entities/
     │   └── user/
     └── shared/
         └── ui/

Правила: - UI --- в `shared/ui` - Бизнес-логика --- в `features` -
Экраны --- в `pages` - Глобальные вещи --- в `app`

------------------------------------------------------------------------

## 📱 Готовые экраны (копируй и используй)

### Экран Login

``` tsx
import { View, Text, TextInput, Pressable } from "react-native";

export default function Login() {
  return (
    <View className="flex-1 justify-center p-6 bg-white">
      <Text className="text-2xl font-bold mb-4">Login</Text>

      <TextInput 
        placeholder="Email"
        className="border p-3 rounded mb-3"
      />

      <TextInput 
        placeholder="Password"
        secureTextEntry
        className="border p-3 rounded mb-6"
      />

      <Pressable className="bg-blue-600 p-3 rounded">
        <Text className="text-white text-center">Sign In</Text>
      </Pressable>
    </View>
  );
}
```

### Экран Profile

``` tsx
import { View, Text, Image } from "react-native";

export default function Profile() {
  return (
    <View className="flex-1 items-center p-6 bg-white">
      <Image 
        source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }}
        className="w-24 h-24 rounded-full mb-4"
      />
      <Text className="text-xl font-bold">John Doe</Text>
      <Text className="text-gray-500">john@example.com</Text>
    </View>
  );
}
```

------------------------------------------------------------------------

## ⚠️ Самые важные вещи (запомни навсегда)

1.  Flexbox --- основа верстки в RN.\
2.  Не путай React Web и React Native.\
3.  Сначала Expo → потом CLI.\
4.  Сначала Navigation → потом анимации.\
5.  Всегда пиши на TypeScript.\
6.  Используй NativeWind + StyleSheet вместе.

------------------------------------------------------------------------

## ✅ Как правильно учиться

1.  30% теория → 70% практика.\
2.  Делай мини-проекты:
    -   Todo App\
    -   Weather App\
    -   Chat App\
    -   Notes App\
3.  Каждый день хотя бы 1 час кода.\
4.  Ошибки --- это нормально.\
5.  Читай документацию reactnative.dev.\
6.  Никогда не просто копируй --- переписывай сам.

🚀 Удачи в React Native!
