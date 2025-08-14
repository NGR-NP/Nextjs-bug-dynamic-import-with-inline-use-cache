export const constDevice ={
 mobile:"mobile",
 web:"web"
} satisfies Record<TypeDevice, TypeDevice>


export const constDeviceArray = Object.values(constDevice)