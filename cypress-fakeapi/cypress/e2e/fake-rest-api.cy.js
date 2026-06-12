describe('FakeRestAPI - Users', () => {
    const baseUrl = 'https://fakerestapi.azurewebsites.net'
    it('Criar um novo usuário', () => {
        cy.request({
            method: 'POST',
            url: `${baseUrl}/api/v1/Users`,
            body: {
                "id": 0,
                "userName": "guileomi",
                "password": "senha123"
            }
        }).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.have.property('id');
            expect(response.body.userName).to.eq('guileomi');
        })
    });

    it('Obter um usuário específico', () => {
        cy.request({
            method: 'GET',
            url: `${baseUrl}/api/v1/Users/1`
        }).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.have.property('id', 1);
            expect(response.body).to.have.property('userName');
        })
    });

    it('Atualizar um usuário existente', () => {
        cy.request({
            method: 'PUT',
            url: `${baseUrl}/api/v1/Users/1`,
            body: {
                "id": 1,
                "userName": "guileomi_updated",
                "password": "nova_senha123"
            }
        }).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.have.property('id', 1);
            expect(response.body.userName).to.eq('guileomi_updated');
        })
    });

    it('Excluir um usuário existente', () => {
        cy.request({
            method: 'DELETE',
            url: `${baseUrl}/api/v1/Users/1`
        }).then((response) => {
            expect(response.status).to.eq(200);
        })
    });
});