<?php
    class comments
    {
        public function query($query) {
            $statement = $this->db->prepare($query);
            $result = $statement->execute();
            return $statement->fetchAll();
          }
    }
?>