import { useEffect } from "react"
import { useFBX, useAnimations } from "@react-three/drei"

const DeveloperAvatar = () => {
    const avatar = useFBX("/models/developer-typing.fbx")

    const { actions, names } = useAnimations(
        avatar.animations,
        avatar
    )

    useEffect(() => {
        const action = actions[names[0]]

        action?.reset().play()

        return () => {
            action?.stop()
        }
    }, [actions, names])

    return (
        <primitive
            object={avatar}
            scale={0.05}
            position={[0, 5, 0]}
        />
    )
}
export default DeveloperAvatar
