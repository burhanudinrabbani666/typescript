# Inference vs Assigment

In TypeScript, there are several places where type inference is used to provide type information when there is no explicit type annotation. For example, in this code

```ts
let userAge = 40; // TS known the type as initial value

userAge = "Bani"; // Error
```

The type of the `userAge` variable is inferred to be number. This kind of inference takes place when initializing variables and members, setting parameter default values, and determining function return types.

Next: [Assigning type](./02-assigning-type.md)
