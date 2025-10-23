describe('Função maioridade', function() {

    it('deve retornar "Maior idade" para idades maiores ou iguais a 18', function() {

        expect(maioridade(20)).toBe('Maior idade');  // Verifica se a idade 20 retorna "Maior idade"

        expect(maioridade(18)).toBe('Maior idade');  // Verifica se a idade 18 retorna "Maior idade"

    });
 
    it('deve retornar "Menor idade" para idades menores que 18', function() {

        expect(maioridade(17)).toBe('Menor idade');   // Verifica se a idade 17 retorna "Menor idade"

        expect(maioridade(0)).toBe('Menor idade');    // Verifica se a idade 0 retorna "Menor idade"

    });
 
    it('deve retornar "Idade inválida" para idades inválidas', function() {

        expect(maioridade(-1)).toBe('Idade inválida'); // Verifica se idade negativa retorna "Idade inválida"

        expect(maioridade('texto')).toBe('Idade inválida'); // Verifica se entrada não numérica retorna "Idade inválida"

    });

});