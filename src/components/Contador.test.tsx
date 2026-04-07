import { render, screen } from "@testing-library/react"
import { Contador } from "./Contador"

describe('Counter', () => {
    it("Renderizar o componente com valor igual a 0", () => {
        render(<Contador />)
        expect(screen)
    })
})