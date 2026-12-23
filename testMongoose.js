const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2026');

const schema = mongoose.Schema({ name: String });
schema.methods.boot = function () {
  console.log(this.name + ' загружает ядро Linux');
};

const Distro = mongoose.model('Distro', schema);
const distro = new Distro({ name: 'Ubuntu' });

distro.save().then(() => distro.boot());
