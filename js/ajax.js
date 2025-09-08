    let div = document.getElementById('comm_zone');
    let button = document.getElementById('show_comments');
    let send = document.getElementById('send_comment');
    let send_button = document.getElementById('send_button');
    let auth = document.getElementById('authorization');
    let comments = document.getElementById('comments');
    let comments_form = document.getElementById('comments_form');
    let btn_logout = document.getElementById('logout');
    let logout_area = document.getElementById('logout_area');
    let create_btn = document.getElementById('create');
    let registration = document.getElementById('registration');
    var nickname_user;
    let login_btn = document.getElementById('login_button');
var user_nick;
    
    
    
    function check_session(){
        let params = new URLSearchParams();
        params.set('check_session', "true");

        fetch('/data.php', {
            method: 'post',
            body: params,
        }).then(
            response => {
                console.log(response);
                if (response.ok){
                    return response.text();
                } else {
                    return false;
                }
            }
        ).then(
            text => {
                let json = JSON.parse(text);
                console.log(json);
                if (json === "true"){
                    auth.style.display = 'none';
                    comments.style.display = 'block';
                    comments_form.style.display = 'block';
                    btn_logout.style.display = 'block';
                    logout_area.style.display = 'block';
                    //document.getElementById('userNickname').innerText = user_nick;
                   // document.getElementById('span_username').innerText = "Добро пожаловать, " + user_nick;
                   // document.getElementById('error_enter').innerText = "";

                }else if(json === "coockie"){
                    auth.style.display = 'none';
                    comments.style.display = 'block';
                    comments_form.style.display = 'block';
                    btn_logout.style.display = 'block';
                    logout_area.style.display = 'block';
                    registration.style.display = 'none';
                    // nickname_user = document.cookie;
                     ///nickname_user = nickname_user.replace("username=");
                     document.getElementById('userNickname').innerText = user_nick;
                    document.getElementById('span_username').innerText = "Добро пожаловать, " + user_nick;
                    console.log("nickname: " + user_nick);
                    
                }else{
                    auth.style.display = 'block';
                   // document.getElementById('error_enter').innerText = "Не верный логин и/или пароль";
                    comments.style.display = 'none';
                    
                    
                     
                    comments_form.style.display = 'none';
                    registration.style.display = 'none';
                    btn_logout.style.display = 'none';
                    logout_area.style.display = 'none';
                    
                }
            }
        );
    }
    
    check_session();
    
    function entrance(){           
        
        let params = new URLSearchParams();
       params.set('login', document.getElementById('login').value);
       params.set('password', document.getElementById('pass').value);
       let checkbox = document.getElementById('memory');
       if (checkbox.checked){
           params.set('memory', 'true');
       }
       
       
        fetch('/data.php', {
            method: 'post',
            body: params,
        }).then(
            response => {
                console.log(response);
                if (response.ok){
                    return response.text();
                } else {
                    return false;
                }
            }
        ).then(
            text => {
                let json = JSON.parse(text);
                console.log(json);
                if (json === "true"){
                    user_nick = document.getElementById('login').value; 
                    auth.style.display = 'none';
                    comments.style.display = 'block';
                    comments_form.style.display = 'block';
                    btn_logout.style.display = 'block';
                    logout_area.style.display = 'block';
                    document.getElementById('userNickname').innerText = user_nick;
                    document.getElementById('span_username').innerText = "Добро пожаловать, " + user_nick;
                    document.getElementById('error_enter').innerText = "";
                    
                   
                   
                }else{
                    auth.style.display = 'block';
                    document.getElementById('error_enter').innerText = "Не верный логин и/или пароль";
                    comments.style.display = 'none';
                    comments_form.style.display = 'none';
                    
                }
            }
        );
         
         
       
    }
    
    function logout(){
        auth.style.display = 'block';
        comments.style.display = 'none';
        comments_form.style.display = 'none';
        btn_logout.style.display = 'none';
        logout_area.style.display = 'none';
        registration.style.display = 'none';
        document.getElementById('login').value = "";
        document.getElementById('pass').value = "";
        document.getElementById('memory').checked = false;
        
        let params = new URLSearchParams();
       params.set('logout', "true");
        fetch('/data.php', {
            method: 'post',
            body: params,
        }).then(
            response => {
                console.log(response);
                if (response.ok){
                   // return response.text();
                } else {
                    return false;
                }
            }
        );
        
   
    }
    
    function registr(){
        auth.style.display = 'none';
         registration.style.display = 'block';
    }
    
    function create_account(){
        
        if(document.getElementById('UserNickname').value === '' || document.getElementById('pass1').value === '' || document.getElementById('UserName').value === '' ||
        document.getElementById('UserLastName').value === ''){
            
            document.getElementById('error_empty').innerText = "Поля не заполнены";
        }else if (document.getElementById('pass1').value !== document.getElementById('pass2').value){
            document.getElementById('error_password').innerText = "Пароли не совпадают";
        }else{
            let params = new URLSearchParams();
           params.set('nickname', document.getElementById('UserNickname').value);
           params.set('password', document.getElementById('pass1').value);
           params.set('name', document.getElementById('UserName').value);
           params.set('last_name', document.getElementById('UserLastName').value);
           params.set('color', document.getElementById('Color').value);
    
            fetch('/data.php', {
                method: 'post',
                body: params,
            }).then(
                response => {
                    console.log(response);
                    if (response.ok){
                        return response.text();
                    } else {
                        return false;
                    }
                }
            ).then(
                text => {
                    let json = JSON.parse(text);
                    console.log(json);
                    if (json === "true"){
                       
                        alert("Вы успешно зарегистрировались");
                        logout();
                    }else{
                        
                        document.getElementById('error_repeat').innerText = "Такой аккаунт уже существует";
                        
                        
                    }
                }
            );
        }
        
        
       
    }
    
    login_btn.addEventListener('click', entrance);
    btn_logout.addEventListener('click', logout);
    create_btn.addEventListener('click', registr);
    document.getElementById('exit').addEventListener('click', logout);
    document.getElementById('create_acc').addEventListener('click', create_account);

    function send_comm(){           
        let params_send = new URLSearchParams();
       params_send.set('send_comments', document.getElementById('send_comment').value);
       params_send.set('userNickname', document.getElementById('userNickname').innerText);
       
        fetch('/data.php', {
            method: 'post',
            body: params_send,
        }).then(
            response => {
                console.log(response);
                if (response.ok){
                    return response.text();
                } else {
                    return false;
                }
            }
        ).then(
            text => {
                let json_send = JSON.parse(text);
                console.log(json_send);
                 show_comm();
                 let textarea = document.getElementById('send_comment');
                textarea.value = '';
            }
        );
         
       
    }
    
    function show_comm(){
        let params = new URLSearchParams();
        params.set('show_comments', 'true');

        fetch('/data.php', {
            method: 'post',
            body: params,
        }).then(
            response => {
                console.log(response);
                if (response.ok){
                    return response.text();
                } else {
                    return false;
                }
            }
        ).then(
            text => {
                let json = JSON.parse(text);
                console.log(json);
                
                setMessageList(json);
            }
        );
    }
    
    function hide_comm(){
        div.replaceChildren();
         button.innerHTML = "Показать комментарии";
        button.setAttribute("id", "show_comments");
    }
    
   function delete_comment(){
       let params = new URLSearchParams();
        params.set('id_comm', button_delete.value);

        fetch('/data.php', {
            method: 'post',
            body: params,
        }).then(
            response => {
                console.log(response);
                if (response.ok){
                    return response.text();
                } else {
                    return false;
                }
            }
        );
   }
    
    function setMessageList(json){
        let nickname = document.getElementById('userNickname').innerText;
        div.replaceChildren();
        for (let i=0; i<json.length; i++){
            if (nickname === json[i][1]){
            
                let comments = document.createElement('div');
                comments.setAttribute("class", "p-3 text-primary-emphasis bg-light-subtle border border-info-subtle rounded-3 mb-2");
                comments.innerHTML = `
                        <div class="avatar " style="background-color: #d3eaf2 ";> </div> 
                            <h6>` + json[i][1] +  `</h6> <p>` + json[i][2] + `</p>`
                            
               
                
                let button_delete = document.createElement('button'); 
                button_delete.setAttribute("class", "btn btn-outline-danger");
                button_delete.setAttribute("value", json[i][0]);
                button_delete.setAttribute("id", "danger-outlined" + json[i][0]);
                button_delete.innerText = "Удалить";
                
                           
                comments.appendChild(button_delete);
                
                button_delete.addEventListener('click', function(){
                    let params = new URLSearchParams();
                    params.set('id_comm', button_delete.value);
                
                    fetch('/data.php', {
                        method: 'post',
                        body: params,
                    }).then(
                        response => {
                            console.log(response);
                            if (response.ok){
                                
                                show_comm();
                                return response.text();
                            } else {
                                return false;
                            }
                        }
                    );
                });
                
                

                
                div.appendChild(comments);
              

            }else{
                let comments = document.createElement('div');
                comments.setAttribute("class", "p-3 text-primary-emphasis bg-light-subtle border border-info-subtle rounded-3 mb-2");
                comments.innerHTML = `
                        <div class="avatar " style="background-color: #d3eaf2 ";> </div> 
                            <h6>` + json[i][1] +  `</h6> <p>` + json[i][2] + `</p>
                `
                div.appendChild(comments);
           
            } 
        }
        
        
        button.innerHTML = "Скрыть комментарии";
        button.setAttribute("id", "hide_comments");
    }

    button.addEventListener('click', function(){
        if (button.id === "show_comments"){
        show_comm();
    } else if (button.id === "hide_comments"){
        hide_comm();
    }
        
    });
    send_button.addEventListener('click', send_comm);
    
