
//APP1 : Instanciamiento de VUE 3
const { createApp, ref } = Vue
createApp({
  setup() {
    const message = ref('Hello vue!')
    return {
      message
    }
  }
}).mount('#app')

//APP 2 .- Estas son multiples instancias de componentes
const app2 = createApp({
  data() {
    return {
      count: 0
    }
  }
})
app2.mount('#app2')

//APP 3 .- Enlazando Atributos. El {{ mostacho}} solo puede usarse dentro de los elementos no como atributo de los elementos.
const app3 = createApp({
  setup() {
    const objectOfAttrs = {
      id: 'container',
      class: 'wrapper',
      style: 'background-color:green'
    }
    return {
      objectOfAttrs
    }
  },
  data() {
    return {

    }
  }
})
app3.mount('#app3')

//APP 4 .- Enlazando Atributos. El {{ mostacho}} solo puede usarse dentro de los elementos no como atributo de los elementos.
const app4 = createApp({
  setup() {
    //const number = 1
    return {
      //number
    }
  },
  data() {
    return {
      number: 0
    }
  }
})
app4.mount('#app4')

//APP 5 .- Directiva v-if v-else
const app5 = createApp({
  setup() {
    return {
    }
  },
  data() {
    return {
      seen: true
    }
  }
})
app5.mount('#app5')