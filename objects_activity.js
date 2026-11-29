// Demo utilities and examples for the JavaScript Objects activity

const ObjectsActivity = (function(){
  function demoCreateObject(){
    const book = {
      title: 'Eloquent JavaScript',
      author: 'Marijn Haverbeke',
      pages: 472,
      read() { return `${this.title} by ${this.author} (${this.pages} pages)` }
    };
    return {description: 'Create an object with properties and a method', value: book};
  }

  function demoModifyObject(){
    const user = { name: 'Alex', role: 'student' };
    user.role = 'presenter';
    user.topics = ['objects','methods'];
    return {description: 'Modify properties and add an array property', value: user};
  }

  function demoFactory(){
    function createProduct(name, price){
      return { name, price, tax() { return +(this.price * 0.12).toFixed(2) } };
    }
    const p = createProduct('Notebook', 120);
    return {description: 'Factory function returns objects with methods', value: p};
  }

  function examples(){
    return [demoCreateObject(), demoModifyObject(), demoFactory()];
  }

  // Expose a safe API for the page
  return { demoCreateObject, demoModifyObject, demoFactory, examples };
})();

// Attach to window for easy access from script.js in the browser
if(typeof window !== 'undefined') window.ObjectsActivity = ObjectsActivity;
