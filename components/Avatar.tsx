import { View, Image, Text } from 'react-native'

export default function Avatar({
  url,
  size = 100,
  onUpload,
}: {
  url: string
  size?: number
  onUpload?: (url: string) => void
}) {
  return (
    <View style={{ alignItems: 'center', marginBottom: 20 }}>
      {url ? (
        <Image
          source={{ uri: url }}
          style={{ width: size, height: size, borderRadius: size / 2 }}
        />
      ) : (
        <View
          style={{
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: '#ccc',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Text>No Image</Text>
        </View>
      )}
    </View>
  )
}