// Common helper function
function escapeHtml(str){
  return String(str)
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;')
    .replace(/'/g,'&#39;');
}

document.addEventListener('DOMContentLoaded', () => {

                 // Assignment 1: 
  const signupForm = document.getElementById('signupForm');
  const displayArea = document.getElementById('displayArea');

  signupForm.addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(signupForm);
    const data = {
      name: fd.get('name'),
      email: fd.get('email'),
      password: fd.get('password'),
      gender: fd.get('gender'),
      terms: fd.has('terms')
    };
    displayArea.innerHTML = `
      <h3>Submitted Data</h3>
      <p><b>Name:</b> ${escapeHtml(data.name)}</p>
      <p><b>Email:</b> ${escapeHtml(data.email)}</p>
      <p><b>Password:</b> ${'*'.repeat(data.password.length)}</p>
      <p><b>Gender:</b> ${escapeHtml(data.gender)}</p>
      <p><b>Accepted terms:</b> ${data.terms ? 'Yes' : 'No'}</p>
    `;
  });

                 // Assignment 2:
  const items = [
    {title:'Vintage Camera', summary:'A classic 35mm film camera.',
      details:'Manual 35mm camera from 1960s. Lens 50mm f/1.8. With case and manual.'},
    {title:'Wireless Headphones', summary:'Bluetooth over-ear headphones.',
      details:'30h battery, foldable, mic, ANC, quick charge.'},
    {title:'Handmade Mug', summary:'Ceramic mug with glaze.',
      details:'350ml, dishwasher safe, unique glazing, signed by artist.'}
  ];
  const itemsContainer = document.getElementById('itemsContainer');

  items.forEach((item,i) => {
    const div = document.createElement('div');
    div.className = 'item';
    div.innerHTML = `
      <b>${escapeHtml(item.title)}</b> — ${escapeHtml(item.summary)}
      <div class="details" id="d${i}">${escapeHtml(item.details)}</div>
      <button data-i="${i}">Read more</button>
    `;
    itemsContainer.appendChild(div);
  });

  itemsContainer.addEventListener('click', e => {
    if (e.target.tagName === 'BUTTON'){
      const i = e.target.dataset.i;
      const d = document.getElementById('d'+i);
      if (d.style.display === 'block'){
        d.style.display = 'none';
        e.target.textContent = 'Read more';
      } else {
        d.style.display = 'block';
        e.target.textContent = 'Read less';
      }
    }
  });


                   // Assignment 3:
  const students = [];
  const studentForm = document.getElementById('studentForm');
  const tbody = document.querySelector('#studentsTable tbody');
  const editArea = document.getElementById('editArea');
  const editForm = document.getElementById('editForm');
  const cancelEdit = document.getElementById('cancelEdit');

  // Add student
  studentForm.addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(studentForm);
    students.push({
      name: fd.get('name').trim(),
      age: Number(fd.get('age')),
      course: fd.get('course'),
      roll: fd.get('roll').trim()
    });
    studentForm.reset();
    renderTable();
  });

  // Render students table
  function renderTable(){
    tbody.innerHTML = '';
    students.forEach((s,idx) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${idx+1}</td>
        <td>${escapeHtml(s.name)}</td>
        <td>${s.age}</td>
        <td>${escapeHtml(s.course)}</td>
        <td>${escapeHtml(s.roll)}</td>
        <td>
          <button data-act="edit" data-idx="${idx}">Edit</button>
          <button data-act="del" data-idx="${idx}">Delete</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  }

  // Handle edit / delete
  tbody.addEventListener('click', e => {
    if (e.target.tagName === 'BUTTON'){
      const idx = Number(e.target.dataset.idx);
      if (e.target.dataset.act === 'del'){
        students.splice(idx,1);
        hideEdit();
        renderTable();
      } else {
        showEdit(idx);
      }
    }
  });

  function showEdit(i){
    const s = students[i];
    editForm.index.value = i;
    editForm.name.value = s.name;
    editForm.age.value = s.age;
    editForm.course.value = s.course;
    editForm.roll.value = s.roll;
    editArea.classList.remove('hidden');
  }

  function hideEdit(){
    editArea.classList.add('hidden');
    editForm.reset();
  }

  // Save edit
  editForm.addEventListener('submit', e => {
    e.preventDefault();
    const i = Number(editForm.index.value);
    students[i] = {
      name: editForm.name.value.trim(),
      age: Number(editForm.age.value),
      course: editForm.course.value,
      roll: editForm.roll.value.trim()
    };
    hideEdit();
    renderTable();
  });

  cancelEdit.addEventListener('click', hideEdit);

});
