<?php

    class data_base
    {
        private $db_name, $user_name, $user_password, $server, $connect;
        
        
        
        private function __construct($server, $user_name, $user_password, $db_name)
        {
            $this->db_name = $db_name;
            $this->user_name = $user_name;
            $this->user_password = $user_password;
            $this->server = $server;
            
            $this->connect = mysqli_connect($server, $user_name, $user_password, $db_name);
            if ($this->connect == false){
                
            }else{
                mysqli_set_charset($link, "utf8");
            }
        }
        private static $instance = null;
         public static function getInstance($server, $user_name, $user_password, $db_name)
            {
                if (data_base::$instance == null) {
                    data_base::$instance = new data_base($server, $user_name, $user_password, $db_name);
                }
                return data_base::$instance;
            }

        
        function get_connect()
        {
            return $this->connect;
        }
        
        function query($sql_query)
        {
            $result = mysqli_query($this->connect, $sql_query);
        
            if ($result == false) {
                
                return false;
            }
            
            return $result;
        }
        
        function add_comment($nickname, $text)
        {
            $sql_query = 'INSERT INTO `comment` SET nickname = "' . $nickname . '", text=" '. $text .'"';
            $result = mysqli_query($this->connect, $sql_query);
            if ($result == false) {
               
                return false;
            }
                return $result;

        }
        
        function count_comm()
        {
            $sql = 'SELECT COUNT(*) AS comm FROM comment';
            $result = mysqli_query($this->connect, $sql);
            $row = mysqli_fetch_array($result);
            $num = $row['comm'];
            if ($result == false) {
               
                return false;
            }
            
            return $num;
        }
       
        function deleteComment($id) 
        {
  
            $sql = "DELETE FROM comment WHERE id_comm = '". $id . "'";
            $result = mysqli_query($this->connect, $sql);
            
    
            return $result;
        }
        
        function updateComment($id, $newComment) {
            $sql = 'UPDATE `comment` SET text = "'. $newComment .'" WHERE id_comm = "'. $id. '"';
            $result = mysqli_query($this->connect, $sql); 
            
            return $result;
        }
        
        function __destruct()
        {
          mysqli_close($this->connect);  
        }
    }
?>