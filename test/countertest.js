const { expect } = require('chai');
const counter = require('../src/counter');
// Tuodaan counter ja chai:sta expect-funktio

describe('Counter module', function() {
    beforeEach(function() {
        counter.reset();
    }); // Nollataan laskuri ennen jokaista testiä

    it('should start at 0', function() {
        const value = counter.read();
        expect(value).to.equal(0);
    }); // Testataan että laskuri alkaa nollasta

    it('should increase by 1', function() {
        counter.increase();
        const value = counter.read();
        expect(value).to.equal(1);
    }); // Testataan että laskuri kasvaa oikein

    it('should reset counter to 0', function() {
        counter.increase();
        counter.increase();
        counter.increase();
        counter.reset();
        const value = counter.read();
        expect(value).to.equal(0);
    }); // Testataan resetin toimivuus

});