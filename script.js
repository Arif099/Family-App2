class FamilyMember {
  constructor(name, age, gender) {
    this.name = name;
    this.age = age;
    this.gender = gender;
  }

  celebrateBirthday() {
    this.age += 1;
  }

  changeName(newName) {
    this.name = newName;
  }
}

const familyMembers = [];

function submitFamilyMember() {
  const nameInput = document.getElementById('name');
  const name = nameInput.value;
  const ageInput = document.getElementById('age');
  const age = parseInt(ageInput.value);
  const genderInput = document.getElementById('gender');
  const gender = genderInput.value;

  const familyMember = new FamilyMember(name, age, gender);
  familyMembers.push(familyMember);

  reloadFamilyMembers();
}

function reloadFamilyMembers() {
  const tableHead = document.getElementById('familyMembers').tHead;
  const tableBody = document.getElementById('familyMembers').tBodies[0];

  tableHead.innerHTML = `
  <tr> 
    <th>Name</th>
    <th>Age</th>
    <th>Gender</th>
    <th>Actions</th>
  </tr>`;
  tableBody.innerHTML = '';

  for (const familyMember of familyMembers) {
    const row = document.createElement('tr');
    const index = familyMembers.indexOf(familyMember);
    row.innerHTML = `
    <td>${familyMember.name}</td>
    <td>${familyMember.age}</td>
    <td>${familyMember.gender}</td>
    <td>
      <button onclick="celebrateBirthday(${index})">Birthday</button>
      <button onclick="changeName(${index})">Change Name</button>
    </td>
    `;
    tableBody.appendChild(row);
  }
}

function celebrateBirthday(index) {
  familyMembers[index].celebrateBirthday();
  reloadFamilyMembers();
}

function changeName(index) {
  const newName = prompt('Enter a new name: ');
  if (newName) {
    familyMembers[index].changeName(newName);
    reloadFamilyMembers();
  }
}
